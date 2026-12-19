
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import URL


BASE_DIR = Path(__file__).resolve().parents[1]


class Settings(BaseSettings):
    APP_NAME: str = "OncoTwin Main Backend"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True

    POSTGRES_USER: str = Field(...)
    POSTGRES_PASSWORD: str = Field(...)

    POSTGRES_HOST: str = "localhost"
    POSTGRES_PORT: int = 5431
    POSTGRES_DB: str = "oncotwin_main"

    TWIN_ENGINE_URL: str = "http://127.0.0.1:8001"
    COMPUTATIONAL_ENGINE_URL: str = "http://127.0.0.1:8002"
    FRONTEND_URL: str = "http://localhost:3000"

    MAX_UPLOAD_SIZE_MB: int = 50

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def DATABASE_URL(self):
        return URL.create(
            drivername="postgresql+psycopg",
            username=self.POSTGRES_USER,
            password=self.POSTGRES_PASSWORD,
            host=self.POSTGRES_HOST,
            port=self.POSTGRES_PORT,
            database=self.POSTGRES_DB,
        )


settings = Settings()  # pyright: ignore[reportCallIssue]

STORAGE_DIR = BASE_DIR / "storage" / "medical_documents"
