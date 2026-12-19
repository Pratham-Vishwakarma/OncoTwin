
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.patient import PatientCreate, PatientUpdate, PatientResponse
from app.services import patient_service

router = APIRouter(prefix="/patients", tags=["Patients"])


@router.post(
    "/",
    response_model=PatientResponse,
    status_code=status.HTTP_201_CREATED,
)
def register_patient(
    patient_data: PatientCreate,
    db: Session = Depends(get_db),
):
    try:
        return patient_service.create_patient(db, patient_data)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Patient code already exists",
        )


@router.get("/", response_model=list[PatientResponse])
def list_patients(db: Session = Depends(get_db)):
    return patient_service.get_all_patients(db)


@router.get("/{patient_id}", response_model=PatientResponse)
def get_patient(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    patient = patient_service.get_patient(db, patient_id)

    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    return patient


@router.get("/code/{patient_code}", response_model=PatientResponse)
def get_patient_by_code(
    patient_code: str,
    db: Session = Depends(get_db),
):
    patient = patient_service.get_patient_by_code(db, patient_code)

    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    return patient


@router.patch(
    "/{patient_id}",
    response_model=PatientResponse,
)
def update_patient(
    patient_id: UUID,
    patient_data: PatientUpdate,
    db: Session = Depends(get_db),
):
    patient = patient_service.update_patient(
        db,
        patient_id,
        patient_data,
    )

    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    return patient

@router.delete(
    "/{patient_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_patient(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    deleted = patient_service.delete_patient(db, patient_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Patient not found",
        )

    return None