
import uuid

from sqlalchemy import Column, Date, DateTime, Integer, String, func, text
from sqlalchemy.dialects.postgresql import UUID

from app.database import Base


class Patient(Base):
    __tablename__ = "patients"

    patient_id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True,
    )

    name = Column(String(150), nullable=False)
    age = Column(Integer, nullable=False)
    date_of_birth = Column(Date, nullable=True)
    sex = Column(String(30), nullable=False)

    cancer = Column(String(100), nullable=False)
    stage = Column(String(50), nullable=False)

    er = Column(String(30), nullable=False)
    pr = Column(String(30), nullable=False)
    her2 = Column(String(30), nullable=False)

    status = Column(String(50), nullable=False)

    # Twin Engine integration
    twin_engine_patient_id = Column(
        UUID(as_uuid=True),
        nullable=True,
        unique=True,
        index=True,
    )

    twin_sync_status = Column(
        String(30),
        nullable=False,
        default="pending",
        server_default=text("'pending'"),
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
