import os
from dotenv import load_dotenv
from sqlalchemy.engine import URL
from pathlib import Path

ENV_FILE = Path(__file__).resolve().parents[1] / ".env"
load_dotenv(ENV_FILE)

DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=os.getenv("POSTGRES_USER"),
    password=os.getenv("POSTGRES_PASSWORD"),
    host=os.getenv("DB_HOST", "digital_twin_backend"),
    port=int(os.getenv("DB_PORT", "5431")),
    database=os.getenv("POSTGRES_DB"),
)

# Check if we have required variables or not.
if not all([
    os.getenv("POSTGRES_USER"),
    os.getenv("POSTGRES_PASSWORD"),
    os.getenv("POSTGRES_DB"),
]):
    raise RuntimeError("Database configuration is incomplete")