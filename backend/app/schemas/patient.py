from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class PatientCreate(BaseModel):
    name: str = Field(min_length=1, max_length=150)
    age: int = Field(ge=0, le=120)
    date_of_birth: date | None = None
    sex: str = Field(min_length=1, max_length=30)

    cancer: str = Field(min_length=1, max_length=100)
    stage: str = Field(min_length=1, max_length=50)

    er: str = Field(max_length=30)
    pr: str = Field(max_length=30)
    her2: str = Field(max_length=30)

    status: str = Field(min_length=1, max_length=50)


class PatientUpdate(PatientCreate):
    pass


class PatientResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    patient_id: UUID = Field(serialization_alias="patientId")

    name: str
    age: int
    date_of_birth: date | None = Field(
        default=None,
        serialization_alias="dateOfBirth",
    )
    sex: str

    cancer: str
    stage: str

    er: str
    pr: str
    her2: str

    status: str

    twin_engine_patient_id: UUID | None = Field(
        default=None,
        serialization_alias="twinEnginePatientId",
    )

    twin_sync_status: str = Field(
        serialization_alias="twinSyncStatus",
    )

    updated_at: datetime = Field(serialization_alias="updated")