from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.twin import DigitalTwinCreate, DigitalTwinResponse
from app.services import twin_service

router = APIRouter(prefix="/twins", tags=["Digital Twins"])


@router.post(
    "/",
    response_model=DigitalTwinResponse,
    status_code=status.HTTP_201_CREATED,
)
def initialize_twin(
    twin_data: DigitalTwinCreate,
    db: Session = Depends(get_db),
):
    try:
        return twin_service.create_twin(
            db=db,
            patient_id=twin_data.patient_id,
            configuration=twin_data.configuration,
        )
    except ValueError as exc:
        raise HTTPException(status_code=404 if str(exc) == "Patient not found" else 409,
                            detail=str(exc))


@router.get("/{twin_id}", response_model=DigitalTwinResponse)
def get_twin(twin_id: UUID, db: Session = Depends(get_db)):
    twin = twin_service.get_twin(db, twin_id)

    if not twin:
        raise HTTPException(status_code=404, detail="Digital twin not found")

    return twin


@router.get(
    "/patient/{patient_id}",
    response_model=DigitalTwinResponse,
)
def get_twin_by_patient(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    twin = twin_service.get_twin_by_patient(db, patient_id)

    if not twin:
        raise HTTPException(status_code=404, detail="Digital twin not found")

    return twin
