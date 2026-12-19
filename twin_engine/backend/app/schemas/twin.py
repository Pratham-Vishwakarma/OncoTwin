from datetime import datetime
from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class DigitalTwinCreate(BaseModel):
    patient_id: UUID
    configuration: dict[str, Any] = Field(default_factory=dict)


class DigitalTwinResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    patient_id: UUID
    twin_status: str
    current_state_id: UUID | None
    current_version: int
    configuration: dict[str, Any]
    created_at: datetime
    updated_at: datetime


class TwinStateResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    twin_id: UUID
    version: int
    state_type: str
    state_data: dict[str, Any]
    previous_state_id: UUID | None
    created_at: datetime
    is_current: bool


class TwinStateCreate(BaseModel):
    state_data: dict[str, Any]
    state_type: str = Field(default="clinical", max_length=30)