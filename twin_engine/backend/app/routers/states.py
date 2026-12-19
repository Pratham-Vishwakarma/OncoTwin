from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.twin import TwinStateCreate, TwinStateResponse
from app.services import twin_service

router = APIRouter(prefix="/twins", tags=["Twin States"])


@router.post(
    "/{twin_id}/states",
    response_model=TwinStateResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_state(
    twin_id: UUID,
    state_data: TwinStateCreate,
    db: Session = Depends(get_db),
):
    try:
        return twin_service.create_new_state(
            db=db,
            twin_id=twin_id,
            state_data=state_data.state_data,
            state_type=state_data.state_type,
        )
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@router.get(
    "/{twin_id}/states",
    response_model=list[TwinStateResponse],
)
def get_state_history(
    twin_id: UUID,
    db: Session = Depends(get_db),
):
    twin = twin_service.get_twin(db, twin_id)

    if not twin:
        raise HTTPException(status_code=404, detail="Digital twin not found")

    return twin_service.get_state_history(db, twin_id)


@router.get(
    "/{twin_id}/states/current",
    response_model=TwinStateResponse,
)
def get_current_state(
    twin_id: UUID,
    db: Session = Depends(get_db),
):
    twin = twin_service.get_twin(db, twin_id)

    if not twin:
        raise HTTPException(status_code=404, detail="Digital twin not found")

    current_state = twin_service.get_current_state(db, twin_id)

    if not current_state:
        raise HTTPException(status_code=404, detail="Current state not found")

    return current_state
