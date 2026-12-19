from datetime import datetime
from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class TimelineEventCreate(BaseModel):
    event_type: str = Field(..., min_length=1, max_length=100)
    title: str = Field(..., min_length=1, max_length=200)
    description: str | None = None
    occurred_at: datetime
    event_data: dict[str, Any] = Field(default_factory=dict)


class TimelineEventResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    twin_id: UUID
    event_type: str
    title: str
    description: str | None
    occurred_at: datetime
    event_data: dict[str, Any]
    created_at: datetime