
from uuid import UUID
from pathlib import Path
from typing import cast

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    Response,
    UploadFile,
    status,
)
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.config import STORAGE_DIR
from app.database import get_db
from app.schemas.medical_document import MedicalDocumentResponse
from app.services.medical_document_service import (
    create_medical_document,
    get_patient_documents,
    get_medical_document,
    delete_medical_document,
)


router = APIRouter(
    prefix="/patients/{patient_id}/documents",
    tags=["Medical Documents"],
)


@router.get(
    "/",
    response_model=list[MedicalDocumentResponse],
)
def read_patient_documents(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    return get_patient_documents(db, patient_id)

@router.post(
    "/",
    response_model=MedicalDocumentResponse,
    status_code=status.HTTP_201_CREATED,
)
async def upload_patient_document(
    patient_id: UUID,
    category: str = Form(..., min_length=1, max_length=100),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    return await create_medical_document(
        db=db,
        patient_id=patient_id,
        category=category,
        file=file,
    )

@router.get("/{document_id}/download")
def download_patient_document(
    patient_id: UUID,
    document_id: UUID,
    db: Session = Depends(get_db),
):
    document = get_medical_document(db, document_id)

    document_patient_id = cast(UUID, document.patient_id)

    if document_patient_id != patient_id:
        raise HTTPException(
            status_code=404,
            detail="Medical document not found.",
        )

    storage_root = STORAGE_DIR.resolve()

    stored_path = cast(str, document.storage_path)
    file_path = Path(stored_path).resolve()

    if not file_path.is_relative_to(storage_root):
        raise HTTPException(
            status_code=403,
            detail="Invalid document storage path.",
        )

    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="Document file not found.",
        )

    content_type = cast(str | None, document.content_type)
    original_filename = cast(str, document.original_filename)

    return FileResponse(
        path=file_path,
        media_type=content_type or "application/octet-stream",
        filename=original_filename,
    )

@router.delete(
    "/{document_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_patient_document(
    patient_id: UUID,
    document_id: UUID,
    db: Session = Depends(get_db),
):
    delete_medical_document(
        db=db,
        patient_id=patient_id,
        document_id=document_id,
    )

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )