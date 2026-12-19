from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class ClinicalRecordCreate(BaseModel):
    record_type: str = Field(min_length=1, max_length=100)
    title: str = Field(min_length=1, max_length=200)
    record_date: date
    details: str = Field(min_length=1)
    status: str = Field(min_length=1, max_length=50)


class ClinicalRecordUpdate(ClinicalRecordCreate):
    pass


class ClinicalRecordResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    record_id: UUID = Field(serialization_alias="recordId")
    patient_id: UUID = Field(serialization_alias="patientId")

    record_type: str = Field(serialization_alias="recordType")
    title: str

    record_date: date = Field(serialization_alias="recordDate")
    details: str
    status: str

    created_at: datetime = Field(serialization_alias="createdAt")
    updated_at: datetime = Field(serialization_alias="updatedAt")