
import logging
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.patient import Patient
from app.schemas.patient import PatientCreate, PatientUpdate
from app.clients.twin_engine_client import twin_engine_client

logger = logging.getLogger(__name__)


def get_patients(db: Session) -> list[Patient]:
    return (
        db.query(Patient)
        .order_by(Patient.created_at.desc())
        .all()
    )


def get_patient(db: Session, patient_id: UUID) -> Patient:
    patient = (
        db.query(Patient)
        .filter(Patient.patient_id == patient_id)
        .first()
    )

    if patient is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found.",
        )

    return patient


def get_twin_patient_data(patient: Patient) -> dict:
    date_of_birth = getattr(patient, "date_of_birth")

    return {
        "date_of_birth": (
            date_of_birth.isoformat()
            if date_of_birth is not None
            else None
        ),
        "sex_at_birth": patient.sex,
    }


async def synchronize_patient(patient: Patient) -> UUID:
    patient_code = str(patient.patient_id)

    try:
        twin_patient = await twin_engine_client.get_patient_by_code(
            patient_code
        )

    except HTTPException as exc:
        if exc.status_code != status.HTTP_404_NOT_FOUND:
            raise

        twin_patient = await twin_engine_client.register_patient(
            {
                "patient_code": patient_code,
                **get_twin_patient_data(patient),
            }
        )

    if (
        not isinstance(twin_patient, dict)
        or not isinstance(twin_patient.get("id"), str)
    ):
        raise RuntimeError(
            "Twin Engine returned an invalid patient response."
        )

    twin_patient_id = UUID(twin_patient["id"])

    await twin_engine_client.update_patient(
        str(twin_patient_id),
        get_twin_patient_data(patient),
    )

    return twin_patient_id


async def create_patient(
    db: Session,
    patient_data: PatientCreate,
) -> Patient:
    patient = Patient(**patient_data.model_dump())

    db.add(patient)
    db.commit()
    db.refresh(patient)

    try:
        twin_patient_id = await synchronize_patient(patient)

        setattr(patient, "twin_engine_patient_id", twin_patient_id)
        setattr(patient, "twin_sync_status", "synced")

    except Exception:
        logger.exception(
            "Twin Engine synchronization failed for patient %s",
            patient.patient_id,
        )

        setattr(patient, "twin_sync_status", "failed")

    db.commit()
    db.refresh(patient)

    return patient


async def update_patient(
    db: Session,
    patient_id: UUID,
    patient_data: PatientUpdate,
) -> Patient:
    patient = get_patient(db, patient_id)

    update_data = patient_data.model_dump()

    for field, value in update_data.items():
        setattr(patient, field, value)

    db.commit()
    db.refresh(patient)

    try:
        twin_patient_id = getattr(
            patient,
            "twin_engine_patient_id",
        )

        if twin_patient_id is None:
            twin_patient_id = await synchronize_patient(patient)
            setattr(
                patient,
                "twin_engine_patient_id",
                twin_patient_id,
            )
        else:
            await twin_engine_client.update_patient(
                str(twin_patient_id),
                get_twin_patient_data(patient),
            )

        setattr(patient, "twin_sync_status", "synced")

    except Exception:
        logger.exception(
            "Twin Engine synchronization failed for patient %s",
            patient.patient_id,
        )

        setattr(patient, "twin_sync_status", "failed")

    db.commit()
    db.refresh(patient)

    return patient


async def retry_patient_sync(
    db: Session,
    patient_id: UUID,
) -> Patient:
    patient = get_patient(db, patient_id)

    try:
        twin_patient_id = await synchronize_patient(patient)

        setattr(
            patient,
            "twin_engine_patient_id",
            twin_patient_id,
        )
        setattr(patient, "twin_sync_status", "synced")

    except Exception:
        logger.exception(
            "Twin Engine synchronization retry failed for patient %s",
            patient.patient_id,
        )

        setattr(patient, "twin_sync_status", "failed")

    db.commit()
    db.refresh(patient)

    return patient


async def delete_patient(
    db: Session,
    patient_id: UUID,
) -> None:
    patient = get_patient(db, patient_id)

    # Delete from Twin Engine first, if synchronized.
    if patient.twin_engine_patient_id is not None:
        try:
            await twin_engine_client.delete_patient(
                str(patient.twin_engine_patient_id)
            )
        except HTTPException as exc:
            # Treat an already-deleted Twin Engine record as success.
            if exc.status_code != 404:
                raise

    # Delete from Main Backend only after Twin Engine succeeds.
    db.delete(patient)
    db.commit()

def get_sync_statistics(db: Session) -> dict:
    results = (
        db.query(
            Patient.twin_sync_status,
            func.count(Patient.patient_id),
        )
        .group_by(Patient.twin_sync_status)
        .all()
    )

    statistics = {
        "total": 0,
        "synced": 0,
        "failed": 0,
        "pending": 0,
    }

    for sync_status, count in results:
        statistics["total"] += count

        if sync_status in statistics:
            statistics[sync_status] = count

    return statistics