from uuid import UUID

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.clinical_record import (
    ClinicalRecordCreate,
    ClinicalRecordResponse,
    ClinicalRecordUpdate,
)
from app.services.clinical_record_service import (
    create_clinical_record,
    delete_clinical_record,
    get_clinical_record,
    get_patient_clinical_records,
    update_clinical_record,
)


router = APIRouter(
    prefix="/patients/{patient_id}/clinical-records",
    tags=["Clinical Records"],
)


@router.get(
    "/",
    response_model=list[ClinicalRecordResponse],
)
def read_patient_clinical_records(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return get_patient_clinical_records(db, patient_id)


@router.get(
    "/{record_id}",
    response_model=ClinicalRecordResponse,
)
def read_clinical_record(
    patient_id: UUID,
    record_id: UUID,
    db: Session = Depends(get_db),
):
    return get_clinical_record(db, patient_id, record_id)


@router.post(
    "/",
    response_model=ClinicalRecordResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_new_clinical_record(
    patient_id: UUID,
    record_data: ClinicalRecordCreate,
    db: Session = Depends(get_db),
):
    return create_clinical_record(db, patient_id, record_data)


@router.put(
    "/{record_id}",
    response_model=ClinicalRecordResponse,
)
def update_existing_clinical_record(
    patient_id: UUID,
    record_id: UUID,
    record_data: ClinicalRecordUpdate,
    db: Session = Depends(get_db),
):
    return update_clinical_record(
        db,
        patient_id,
        record_id,
        record_data,
    )


@router.delete(
    "/{record_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_existing_clinical_record(
    patient_id: UUID,
    record_id: UUID,
    db: Session = Depends(get_db),
):
    delete_clinical_record(db, patient_id, record_id)

    return Response(status_code=status.HTTP_204_NO_CONTENT)