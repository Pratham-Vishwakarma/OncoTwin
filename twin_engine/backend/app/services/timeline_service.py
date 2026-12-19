
from uuid import UUID

from sqlalchemy.orm import Session

from app.models import DigitalTwin, TwinTimelineEvent
from app.schemas.timeline import TimelineEventCreate


def create_timeline_event(
    db: Session,
    twin_id: UUID,
    event_data: TimelineEventCreate,
) -> TwinTimelineEvent:
    twin = db.query(DigitalTwin).filter(
        DigitalTwin.id == twin_id
    ).first()

    if not twin:
        raise ValueError("Digital twin not found")

    event = TwinTimelineEvent(
        twin_id=twin_id,
        event_type=event_data.event_type,
        title=event_data.title,
        description=event_data.description,
        occurred_at=event_data.occurred_at,
        event_data=event_data.event_data,
    )

    db.add(event)
    db.commit()
    db.refresh(event)

    return event


def get_timeline(db: Session, twin_id: UUID):
    return db.query(TwinTimelineEvent).filter(
        TwinTimelineEvent.twin_id == twin_id
    ).order_by(
        TwinTimelineEvent.occurred_at.desc()
    ).all()
