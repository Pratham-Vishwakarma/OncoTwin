import uuid
from pathlib import Path

from fastapi import HTTPException, UploadFile

from app.config import settings, STORAGE_DIR


CHUNK_SIZE = 1024 * 1024

ALLOWED_EXTENSIONS = {
    ".pdf",
    ".jpg",
    ".jpeg",
    ".png",
}


FILE_SIGNATURES = {
    ".pdf": [b"%PDF-"],
    ".jpg": [b"\xff\xd8\xff"],
    ".jpeg": [b"\xff\xd8\xff"],
    ".png": [b"\x89PNG\r\n\x1a\n"],
}


async def save_medical_document(file: UploadFile) -> dict:
    """
    Validate and save a medical document using a generated filename.
    Original filenames are not used as storage paths.
    """

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="A filename is required.",
        )

    extension = Path(file.filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type.",
        )

    max_size = settings.MAX_UPLOAD_SIZE_MB * 1024 * 1024
    file_id = str(uuid.uuid4())
    stored_filename = f"{file_id}{extension}"

    STORAGE_DIR.mkdir(parents=True, exist_ok=True)

    destination = STORAGE_DIR / stored_filename
    total_size = 0
    first_chunk = True

    try:
        with destination.open("wb") as output_file:
            while True:
                chunk = await file.read(CHUNK_SIZE)

                if not chunk:
                    break

                if first_chunk:
                    valid_signature = any(
                        chunk.startswith(signature)
                        for signature in FILE_SIGNATURES[extension]
                    )

                    if not valid_signature:
                        raise HTTPException(
                            status_code=400,
                            detail="File content does not match its extension.",
                        )

                    first_chunk = False

                total_size += len(chunk)

                if total_size > max_size:
                    raise HTTPException(
                        status_code=413,
                        detail=(
                            f"File exceeds the maximum size of "
                            f"{settings.MAX_UPLOAD_SIZE_MB} MB."
                        ),
                    )

                output_file.write(chunk)

        if total_size == 0:
            raise HTTPException(
                status_code=400,
                detail="Empty files are not allowed.",
            )

        return {
            "file_id": file_id,
            "stored_filename": stored_filename,
            "original_filename": Path(file.filename).name,
            "file_extension": extension,
            "file_size": total_size,
            "storage_path": str(destination),
        }

    except Exception:
        destination.unlink(missing_ok=True)
        raise

    finally:
        await file.close()