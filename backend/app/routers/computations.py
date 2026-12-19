from fastapi import APIRouter, HTTPException
import httpx

from app.services.digital_twin_service import get_patient_twin_id
from app.clients.computational_engine_client import (
    computational_engine_client,
)
from app.database import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from uuid import UUID


router = APIRouter(prefix="/computations", tags=["Computations"])


@router.post("/patient/{patient_id}")
async def compute_patient_twin(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    try:
        twin_id = await get_patient_twin_id(db, patient_id)

        return await computational_engine_client.compute_twin(twin_id)

    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=exc.response.status_code,
            detail="Computational Engine failed to process the Digital Twin.",
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="Computational Engine is unavailable.",
        )