from fastapi import FastAPI, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.database import get_db
from app.routers import (
    patients,
    twins,
    states,
    observations,
    timeline,
)

app = FastAPI(
    title="OncoTwin - Digital Twin Engine",
    description=(
        "Breast cancer patient digital twin management, "
        "clinical observations, longitudinal state versioning "
        "and timeline APIs."
    ),
    version="1.0.0"
)


@app.get("/", tags=["System"])
def home():
    return {
        "message": "OncoTwin Digital Twin Engine is running",
        "docs": "/docs",
    }


@app.get("/health", tags=["System"])
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))

    return {
        "status": "healthy",
        "database": "connected",
    }


app.include_router(patients.router, prefix="/api/v1")
app.include_router(twins.router, prefix="/api/v1")
app.include_router(states.router, prefix="/api/v1")
app.include_router(observations.router, prefix="/api/v1")
app.include_router(timeline.router, prefix="/api/v1")
