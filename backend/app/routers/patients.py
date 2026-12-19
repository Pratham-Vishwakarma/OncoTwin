from uuid import UUID

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.patient import (
    PatientCreate,
    PatientResponse,
    PatientUpdate,
)
from app.services.patient_service import (
    create_patient,
    delete_patient,
    get_patient,
    get_patients,
    update_patient,
    retry_patient_sync,
    get_sync_statistics,
)


router = APIRouter(
    prefix="/patients",
    tags=["Patients"],
)


@router.get(
    "/",
    response_model=list[PatientResponse],
)
def read_patients(
    db: Session = Depends(get_db),
):
    return get_patients(db)


@router.get(
    "/{patient_id}",
    response_model=PatientResponse,
)
def read_patient(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return get_patient(db, patient_id)


@router.post(
    "/",
    response_model=PatientResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_new_patient(
    patient_data: PatientCreate,
    db: Session = Depends(get_db),
):
    return await create_patient(db, patient_data)

@router.put(
    "/{patient_id}",
    response_model=PatientResponse,
)
async def update_existing_patient(
    patient_id: UUID,
    patient_data: PatientUpdate,
    db: Session = Depends(get_db),
):
    return await update_patient(db, patient_id, patient_data)


@router.delete(
    "/{patient_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_existing_patient(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    await delete_patient(db, patient_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)

@router.post(
    "/{patient_id}/sync",
    response_model=PatientResponse,
)
async def retry_patient_synchronization(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return await retry_patient_sync(db, patient_id)

@router.get("/sync/statistics")
def get_patient_sync_statistics(
    db: Session = Depends(get_db),
):
    return get_sync_statistics(db)