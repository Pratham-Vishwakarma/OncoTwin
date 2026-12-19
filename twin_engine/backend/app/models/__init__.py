import uuid
from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    DateTime,
    ForeignKey,
    Boolean,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from app.database import Base


# 1. PATIENTS
class Patient(Base):
    __tablename__ = "patients"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_code = Column(String(100), unique=True, nullable=False, index=True)
    date_of_birth = Column(Date, nullable=True)
    sex_at_birth = Column(String(30), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# 2. DIGITAL TWINS
class DigitalTwin(Base):
    __tablename__ = "digital_twin"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(
        UUID(as_uuid=True),
        ForeignKey("patients.id", ondelete="CASCADE"),
        nullable=False,
        unique=True
    )
    twin_status = Column(String(30), nullable=False, default="active")
    current_state_id = Column(
        UUID(as_uuid=True),
        ForeignKey("twin_state.id", ondelete="SET NULL", use_alter=True),
        nullable=True
    )
    current_version = Column(Integer, nullable=False, default=0)
    configuration = Column(JSONB, nullable=False, default=dict)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    patient = relationship("Patient")


# 3. TWIN STATES
class TwinState(Base): 
    __tablename__ = "twin_state"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    twin_id = Column(
        UUID(as_uuid=True),
        ForeignKey("digital_twin.id", ondelete="CASCADE"),
        nullable=False
    )
    version = Column(Integer, nullable=False)
    state_type = Column(String(30), nullable=False, default="clinical")
    state_data = Column(JSONB, nullable=False)
    previous_state_id = Column(
        UUID(as_uuid=True),
        ForeignKey("twin_state.id", ondelete="SET NULL"), 
        nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    is_current = Column(Boolean, nullable=False, default=True)

    __table_args__ = (
        UniqueConstraint("twin_id", "version", name="uq_twin_state_version"),
    )


# 4. TWIN OBSERVATIONS
class TwinObservation(Base):
    __tablename__ = "twin_observations"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    twin_id = Column(
        UUID(as_uuid=True),
        ForeignKey("digital_twin.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )
    # state_id = Column(
    #     UUID(as_uuid=True),
    #     ForeignKey("twin_state.id", ondelete="CASCADE"),
    #     nullable=False,
    # )
    observation_type = Column(String(100), nullable=False)
    observation_name = Column(String(200), nullable=False)
    value = Column(JSONB, nullable=False)
    unit = Column(String(50), nullable=True)
    observed_at = Column(DateTime(timezone=True), nullable=False)
    source = Column(String(100), nullable=True)
    source_document_id = Column(String(200), nullable=True)
    verification_status = Column(
        String(30),
        nullable=False,
        default="unverified"
    )
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# 5. TWIN TIMELINE EVENTS
class TwinTimelineEvent(Base):
    __tablename__ = "twin_timeline_events"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    twin_id = Column(
        UUID(as_uuid=True),
        ForeignKey("digital_twin.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )
    event_type = Column(String(100), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    occurred_at = Column(DateTime(timezone=True), nullable=False)
    # state_id = Column(
    #     UUID(as_uuid=True),
    #     ForeignKey("twin_state.id", ondelete="CASCADE"),
    #     nullable=False,
    # )
    event_data = Column(JSONB, nullable=False, default=dict)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
