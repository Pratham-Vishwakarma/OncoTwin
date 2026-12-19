
from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.digital_twin_service import (
    create_digital_twin,
    get_patient_digital_twin,
    get_digital_twin,
    create_patient_twin_state,
    get_patient_twin_state_history,
    get_patient_current_twin_state,
)


router = APIRouter(
    prefix="/digital-twins",
    tags=["Digital Twins"],
)


@router.post(
    "/patient/{patient_id}",
    status_code=status.HTTP_201_CREATED,
)
async def create_patient_twin(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return await create_digital_twin(db, patient_id)


@router.get(
    "/patient/{patient_id}",
)
async def read_patient_twin(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return await get_patient_digital_twin(db, patient_id)


@router.get(
    "/{twin_id}",
)
async def read_digital_twin(
    twin_id: UUID,
):
    return await get_digital_twin(twin_id)

@router.post(
    "/patient/{patient_id}/states",
    status_code=status.HTTP_201_CREATED,
)
async def create_patient_state(
    patient_id: UUID,
    state_data: dict,
    db: Session = Depends(get_db),
):
    return await create_patient_twin_state(
        db,
        patient_id,
        state_data,
    )


@router.get(
    "/patient/{patient_id}/states",
)
async def read_patient_state_history(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return await get_patient_twin_state_history(
        db,
        patient_id,
    )


@router.get(
    "/patient/{patient_id}/states/current",
)
async def read_patient_current_state(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return await get_patient_current_twin_state(
        db,
        patient_id,
    )