from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class MedicalDocumentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    document_id: UUID = Field(
        serialization_alias="documentId"
    )

    patient_id: UUID = Field(
        serialization_alias="patientId"
    )

    original_filename: str = Field(
        serialization_alias="originalFilename"
    )

    file_extension: str = Field(
        serialization_alias="fileExtension"
    )

    content_type: str | None = Field(
        default=None,
        serialization_alias="contentType",
    )

    file_size: int = Field(
        serialization_alias="fileSize"
    )

    category: str

    uploaded_at: datetime = Field(
        serialization_alias="uploadedAt"
    )
