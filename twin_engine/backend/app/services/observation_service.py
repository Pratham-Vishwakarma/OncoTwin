
from uuid import UUID

from sqlalchemy.orm import Session

from app.models import DigitalTwin, TwinObservation
from app.schemas.observation import TwinObservationCreate


def create_observation(
    db: Session,
    twin_id: UUID,
    observation_data: TwinObservationCreate,
) -> TwinObservation:
    twin = db.query(DigitalTwin).filter(
        DigitalTwin.id == twin_id
    ).first()

    if not twin:
        raise ValueError("Digital twin not found")

    observation = TwinObservation(
        twin_id=twin_id,
        observation_type=observation_data.observation_type,
        observation_name=observation_data.observation_name,
        value=observation_data.value,
        unit=observation_data.unit,
        observed_at=observation_data.observed_at,
        source=observation_data.source,
        source_document_id=observation_data.source_document_id,
        verification_status=observation_data.verification_status,
    )

    db.add(observation)
    db.commit()
    db.refresh(observation)

    return observation


def get_observation(db: Session, observation_id: UUID):
    return db.query(TwinObservation).filter(
        TwinObservation.id == observation_id
    ).first()


def get_twin_observations(db: Session, twin_id: UUID):
    return db.query(TwinObservation).filter(
        TwinObservation.twin_id == twin_id
    ).order_by(
        TwinObservation.observed_at.desc()
    ).all()


def delete_observation(db: Session, observation_id: UUID):
    observation = get_observation(db, observation_id)

    if not observation:
        return False

    db.delete(observation)
    db.commit()

    return True
