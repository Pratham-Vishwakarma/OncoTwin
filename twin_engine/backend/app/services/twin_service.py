from typing import Any
from uuid import UUID

from sqlalchemy.orm import Session

from app.models import DigitalTwin, Patient, TwinState


def create_twin(
    db: Session,
    patient_id: UUID,
    configuration: dict | None = None,
    initial_state_data: dict | None = None,
) -> DigitalTwin:
    patient = db.query(Patient).filter(
        Patient.id == patient_id
    ).first()

    if not patient:
        raise ValueError("Patient not found")

    existing_twin = db.query(DigitalTwin).filter(
        DigitalTwin.patient_id == patient_id
    ).first()

    if existing_twin:
        raise ValueError("A digital twin already exists for this patient")

    try:
        twin = DigitalTwin(
            patient_id=patient_id,
            configuration=configuration or {},
            current_version=0,
            twin_status="active",
        )

        db.add(twin)
        db.flush()

        initial_state = TwinState(
            twin_id=twin.id,
            version=1,
            state_type="clinical",
            state_data=initial_state_data or {},
            previous_state_id=None,
            is_current=True,
        )

        db.add(initial_state)
        db.flush()

        twin.current_state_id = initial_state.id
        twin.current_version = 1

        db.commit()
        db.refresh(twin)

        return twin

    except Exception:
        db.rollback()
        raise


def get_twin(db: Session, twin_id: UUID):
    return db.query(DigitalTwin).filter(
        DigitalTwin.id == twin_id
    ).first()


def get_twin_by_patient(db: Session, patient_id: UUID):
    return db.query(DigitalTwin).filter(
        DigitalTwin.patient_id == patient_id
    ).first()


def get_current_state(db: Session, twin_id: UUID):
    twin = get_twin(db, twin_id)

    if not twin or not twin.current_state_id:
        return None

    return db.query(TwinState).filter(
        TwinState.id == twin.current_state_id
    ).first()


def get_state_history(db: Session, twin_id: UUID):
    return db.query(TwinState).filter(
        TwinState.twin_id == twin_id
    ).order_by(
        TwinState.version.desc()
    ).all()


def create_new_state(
    db: Session,
    twin_id: UUID,
    state_data: dict[str, Any],
    state_type: str = "clinical",
) -> TwinState:
    try:
        twin = db.query(DigitalTwin).filter(
            DigitalTwin.id == twin_id
        ).with_for_update().first()

        if not twin:
            raise ValueError("Digital twin not found")

        previous_state = None

        if twin.current_state_id:
            previous_state = db.query(TwinState).filter(
                TwinState.id == twin.current_state_id
            ).first()

        next_version = twin.current_version + 1

        if previous_state:
            previous_state.is_current = False

        new_state = TwinState(
            twin_id=twin.id,
            version=next_version,
            state_type=state_type,
            state_data=state_data,
            previous_state_id=previous_state.id if previous_state else None,
            is_current=True,
        )

        db.add(new_state)
        db.flush()

        twin.current_state_id = new_state.id
        twin.current_version = next_version

        db.commit()
        db.refresh(new_state)

        return new_state

    except Exception:
        db.rollback()
        raise
