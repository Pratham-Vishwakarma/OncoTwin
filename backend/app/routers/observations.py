from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.clients.twin_engine_client import twin_engine_client
from app.services.digital_twin_service import get_patient_twin_id

router = APIRouter(prefix="/observations", tags=["Clinical Observations"])


@router.post("/patient/{patient_id}")
async def add_patient_observation(
    patient_id: UUID,
    observation_data: dict,
    db: Session = Depends(get_db),
):
    twin_id = await get_patient_twin_id(db, patient_id)

    try:
        return await twin_engine_client.add_observation(
            twin_id,
            observation_data,
        )
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))


@router.get("/patient/{patient_id}")
async def get_patient_observations(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    twin_id = await get_patient_twin_id(db, patient_id)

    try:
        return await twin_engine_client.get_observations(twin_id)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))