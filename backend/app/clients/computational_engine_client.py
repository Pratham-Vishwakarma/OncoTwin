import httpx

from app.config import settings


class ComputationalEngineClient:
    def __init__(self):
        self.base_url = settings.COMPUTATIONAL_ENGINE_URL.rstrip("/")

    async def compute_twin(self, twin_id: str):
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                f"{self.base_url}/api/v1/computations/{twin_id}"
            )
            response.raise_for_status()
            return response.json()


computational_engine_client = ComputationalEngineClient()