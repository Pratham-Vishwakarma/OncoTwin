from uuid import UUID
from typing import Any

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.patient import Patient
from app.clients.twin_engine_client import twin_engine_client
from app.services.patient_service import get_patient


async def create_digital_twin(
    db: Session,
    patient_id: UUID,
    configuration: dict | None = None,
) -> Any:
    patient = get_patient(db, patient_id)

    twin_patient_id = patient.twin_engine_patient_id

    if twin_patient_id is None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Patient is not synchronized with Twin Engine.",
        )

    # Check whether this patient already has a Digital Twin.
    try:
        existing_twin = await twin_engine_client.get_twin_by_patient(
            str(twin_patient_id)
        )

        if existing_twin:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Digital Twin already exists for this patient.",
            )

    except HTTPException as exc:
        if exc.status_code != status.HTTP_404_NOT_FOUND:
            raise

    return await twin_engine_client.create_twin(
        {
            "patient_id": str(twin_patient_id),
            "configuration": configuration or {},
        }
    )


async def get_patient_digital_twin(
    db: Session,
    patient_id: UUID,
) -> Any:
    patient = get_patient(db, patient_id)

    if patient.twin_engine_patient_id is None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Patient is not synchronized with Twin Engine.",
        )

    return await twin_engine_client.get_twin_by_patient(
        str(patient.twin_engine_patient_id)
    )


async def get_digital_twin(twin_id: UUID) -> Any:
    return await twin_engine_client.get_twin(str(twin_id))

async def get_patient_twin_id(
    db: Session,
    patient_id: UUID,
) -> str:
    patient = get_patient(db, patient_id)

    if patient.twin_engine_patient_id is None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Patient is not synchronized with Twin Engine.",
        )

    twin = await twin_engine_client.get_twin_by_patient(
        str(patient.twin_engine_patient_id)
    )

    if not twin or not twin.get("id"):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Digital Twin not found for this patient.",
        )

    return str(twin["id"])


async def create_patient_twin_state(
    db: Session,
    patient_id: UUID,
    state_data: dict,
) -> Any:
    twin_id = await get_patient_twin_id(db, patient_id)

    return await twin_engine_client.create_state(
        twin_id,
        state_data,
    )


async def get_patient_twin_state_history(
    db: Session,
    patient_id: UUID,
) -> Any:
    twin_id = await get_patient_twin_id(db, patient_id)

    return await twin_engine_client.get_state_history(twin_id)


async def get_patient_current_twin_state(
    db: Session,
    patient_id: UUID,
) -> Any:
    twin_id = await get_patient_twin_id(db, patient_id)

    return await twin_engine_client.get_current_state(twin_id)