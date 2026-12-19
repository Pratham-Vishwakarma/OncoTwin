from fastapi import FastAPI, HTTPException
import httpx

from app.config import settings
from app.services.computation_service import run_computation


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Analytical and computational service for OncoTwin Digital Twins.",
)


@app.get("/")
async def root():
    return {
        "service": settings.APP_NAME,
        "status": "running",
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
    }


@app.post("/api/v1/computations/{twin_id}")
async def compute_twin(twin_id: str):
    try:
        result = await run_computation(twin_id)
        return result

    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=exc.response.status_code,
            detail="Failed to retrieve Digital Twin data.",
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="Twin Engine Backend is unavailable.",
        )