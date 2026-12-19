from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class PatientCreate(BaseModel):
    patient_code: str = Field(..., min_length=1, max_length=100)
    date_of_birth: date | None = None
    sex_at_birth: str | None = Field(default=None, max_length=30)

class PatientUpdate(BaseModel):
    date_of_birth: date | None = None
    sex_at_birth: str | None = Field(default=None, max_length=30)

class PatientResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    patient_code: str
    date_of_birth: date | None
    sex_at_birth: str | None
    created_at: datetime
