import httpx
from app.config import settings


class TwinEngineClient:
    def __init__(self):
        self.base_url = f"{settings.TWIN_ENGINE_URL}/api/v1"

    async def get_current_state(self, twin_id: str):
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(
                f"{self.base_url}/twins/{twin_id}/states/current"
            )
            response.raise_for_status()
            return response.json()

    async def get_observations(self, twin_id: str):
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(
                f"{self.base_url}/twins/{twin_id}/observations"
            )
            response.raise_for_status()
            return response.json()

    async def get_timeline(self, twin_id: str):
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.get(
                f"{self.base_url}/twins/{twin_id}/timeline"
            )
            response.raise_for_status()
            return response.json()


twin_engine_client = TwinEngineClient()