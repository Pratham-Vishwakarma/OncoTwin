
from uuid import UUID
from pathlib import Path
import logging
from typing import cast

from fastapi import HTTPException, status, UploadFile
from sqlalchemy.orm import Session

from app.models.medical_document import MedicalDocument
from app.models.patient import Patient
from app.services.storage_service import save_medical_document


def get_patient_documents(
    db: Session,
    patient_id: UUID,
) -> list[MedicalDocument]:

    patient = (
        db.query(Patient)
        .filter(Patient.patient_id == patient_id)
        .first()
    )

    if patient is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found.",
        )

    return (
        db.query(MedicalDocument)
        .filter(MedicalDocument.patient_id == patient_id)
        .order_by(MedicalDocument.uploaded_at.desc())
        .all()
    )


def get_medical_document(
    db: Session,
    document_id: UUID,
) -> MedicalDocument:

    document = (
        db.query(MedicalDocument)
        .filter(MedicalDocument.document_id == document_id)
        .first()
    )

    if document is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Medical document not found.",
        )

    return document


async def create_medical_document(
    db: Session,
    patient_id: UUID,
    category: str,
    file: UploadFile,
) -> MedicalDocument:

    patient = (
        db.query(Patient)
        .filter(Patient.patient_id == patient_id)
        .first()
    )

    if patient is None:
        await file.close()

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found.",
        )

    file_data = await save_medical_document(file)

    document = MedicalDocument(
        patient_id=patient_id,
        original_filename=file_data["original_filename"],
        stored_filename=file_data["stored_filename"],
        file_extension=file_data["file_extension"],
        content_type=file.content_type,
        file_size=file_data["file_size"],
        category=category,
        storage_path=file_data["storage_path"],
    )

    try:
        db.add(document)
        db.commit()
        db.refresh(document)

        return document

    except Exception:
        db.rollback()

        Path(file_data["storage_path"]).unlink(missing_ok=True)

        raise

def delete_medical_document(
    db: Session,
    patient_id: UUID,
    document_id: UUID,
) -> None:

    document = get_medical_document(db, document_id)
    document_patient_id = cast(UUID, document.patient_id)

    if document_patient_id != patient_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Medical document not found.",
        )
    stored_path = cast(str, document.storage_path)
    storage_path = Path(stored_path)

    try:
        db.delete(document)
        db.commit()

    except Exception:
        db.rollback()
        raise

    try:
        storage_path.unlink(missing_ok=True)
    except OSError:
        logging.exception(
            "Failed to delete medical document file: %s",
            storage_path,
        )