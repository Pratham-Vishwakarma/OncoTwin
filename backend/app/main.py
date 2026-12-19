from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.routers import (
    patients,
    medical_documents,
    clinical_records,
    digital_twins,
    observations,
    timeline,
    computations
)


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=(
        "Central orchestration backend for OncoTwin, "
        "managing patients, clinical records, medical documents "
        "and digital twin services."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    patients.router,
    prefix="/api/v1",
)

app.include_router(
    medical_documents.router,
    prefix="/api/v1",
)

app.include_router(
    clinical_records.router,
    prefix="/api/v1",
)

app.include_router(
    digital_twins.router,
    prefix="/api/v1",
)
app.include_router(
    observations.router,
    prefix="/api/v1",
)

app.include_router(
    timeline.router, 
    prefix="/api/v1/timeline"
)

app.include_router(
    computations.router,
    prefix="/api/v1",
)

@app.get("/", tags=["System"])
def home():
    return {
        "message": "OncoTwin Main Backend is running",
        "version": settings.APP_VERSION,
        "docs": "/docs",
    }


@app.get("/health", tags=["System"])
def health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected",
            "service": "main_backend",
        }

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed",
        )
