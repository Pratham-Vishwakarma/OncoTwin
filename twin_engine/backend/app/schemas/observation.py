from datetime import datetime
from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class TwinObservationCreate(BaseModel):
    observation_type: str = Field(..., min_length=1, max_length=100)
    observation_name: str = Field(..., min_length=1, max_length=200)
    value: Any
    unit: str | None = Field(default=None, max_length=50)
    observed_at: datetime
    source: str | None = Field(default=None, max_length=100)
    source_document_id: str | None = Field(default=None, max_length=200)
    verification_status: str = Field(default="unverified", max_length=30)


class TwinObservationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    twin_id: UUID
    observation_type: str
    observation_name: str
    value: Any
    unit: str | None
    observed_at: datetime
    source: str | None
    source_document_id: str | None
    verification_status: str
    created_at: datetime
