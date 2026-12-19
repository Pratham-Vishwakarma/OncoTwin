from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.observation import (
    TwinObservationCreate,
    TwinObservationResponse,
)
from app.services import observation_service

router = APIRouter(prefix="/twins", tags=["Clinical Observations"])


@router.post(
    "/{twin_id}/observations",
    response_model=TwinObservationResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_observation(
    twin_id: UUID,
    observation_data: TwinObservationCreate,
    db: Session = Depends(get_db),
):
    try:
        return observation_service.create_observation(
            db, twin_id, observation_data
        )
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@router.get(
    "/{twin_id}/observations",
    response_model=list[TwinObservationResponse],
)
def get_observations(
    twin_id: UUID,
    db: Session = Depends(get_db),
):
    return observation_service.get_twin_observations(db, twin_id)


@router.delete(
    "/observations/{observation_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def remove_observation(
    observation_id: UUID,
    db: Session = Depends(get_db),
):
    deleted = observation_service.delete_observation(db, observation_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Observation not found")

    return None
