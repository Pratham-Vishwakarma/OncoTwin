from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.timeline import (
    TimelineEventCreate,
    TimelineEventResponse,
)
from app.services import timeline_service

router = APIRouter(prefix="/twins", tags=["Twin Timeline"])


@router.post(
    "/{twin_id}/timeline",
    response_model=TimelineEventResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_timeline_event(
    twin_id: UUID,
    event_data: TimelineEventCreate,
    db: Session = Depends(get_db),
):
    try:
        return timeline_service.create_timeline_event(
            db, twin_id, event_data
        )
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc))


@router.get(
    "/{twin_id}/timeline",
    response_model=list[TimelineEventResponse],
)
def get_timeline(
    twin_id: UUID,
    db: Session = Depends(get_db),
):
    return timeline_service.get_timeline(db, twin_id)
