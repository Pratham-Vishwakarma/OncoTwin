
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "OncoTwin Computational Engine"
    APP_VERSION: str = "1.0.0"

    TWIN_ENGINE_URL: str = "http://127.0.0.1:8001"

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()
