from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.clinical_record import ClinicalRecord
from app.models.patient import Patient
from app.schemas.clinical_record import (
    ClinicalRecordCreate,
    ClinicalRecordUpdate,
)


def get_patient_clinical_records(
    db: Session,
    patient_id: UUID,
) -> list[ClinicalRecord]:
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

    return (
        db.query(ClinicalRecord)
        .filter(ClinicalRecord.patient_id == patient_id)
        .order_by(ClinicalRecord.record_date.desc())
        .all()
    )


def get_clinical_record(
    db: Session,
    patient_id: UUID,
    record_id: UUID,
) -> ClinicalRecord:
    record = (
        db.query(ClinicalRecord)
        .filter(
            ClinicalRecord.record_id == record_id,
            ClinicalRecord.patient_id == patient_id,
        )
        .first()
    )

    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Clinical record not found.",
        )

    return record


def create_clinical_record(
    db: Session,
    patient_id: UUID,
    record_data: ClinicalRecordCreate,
) -> ClinicalRecord:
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

    record = ClinicalRecord(
        patient_id=patient_id,
        **record_data.model_dump(),
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    return record


def update_clinical_record(
    db: Session,
    patient_id: UUID,
    record_id: UUID,
    record_data: ClinicalRecordUpdate,
) -> ClinicalRecord:
    record = get_clinical_record(db, patient_id, record_id)

    update_data = record_data.model_dump()

    for field, value in update_data.items():
        setattr(record, field, value)

    db.commit()
    db.refresh(record)

    return record


def delete_clinical_record(
    db: Session,
    patient_id: UUID,
    record_id: UUID,
) -> None:
    record = get_clinical_record(db, patient_id, record_id)

    db.delete(record)
    db.commit()