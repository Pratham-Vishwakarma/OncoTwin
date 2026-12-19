from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.digital_twin_service import get_patient_twin_id
from app.clients.twin_engine_client import twin_engine_client

router = APIRouter(tags=["Patient Timeline"])


@router.post("/patient/{patient_id}")
async def add_timeline_event(
    patient_id: UUID,
    event_data: dict,
    db: Session = Depends(get_db),
):
    twin_id = await get_patient_twin_id(db, patient_id)

    return await twin_engine_client.add_timeline_event(
        twin_id,
        event_data,
    )


@router.get("/patient/{patient_id}")
async def get_patient_timeline(
    patient_id: UUID,
    db: Session = Depends(get_db),
):
    twin_id = await get_patient_twin_id(db, patient_id)

    return await twin_engine_client.get_timeline(twin_id)