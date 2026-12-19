import httpx

from fastapi import HTTPException

from app.config import settings


class TwinEngineClient:
    def __init__(self):
        self.base_url = (
            f"{settings.TWIN_ENGINE_URL.rstrip('/')}/api/v1"
        )
        self.timeout = 20.0

    async def _request(
        self,
        method: str,
        path: str,
        json_data: dict | None = None,
    ):
        try:
            async with httpx.AsyncClient(
                base_url=self.base_url,
                timeout=self.timeout,
            ) as client:
                response = await client.request(
                    method=method,
                    url=path,
                    json=json_data,
                )

                response.raise_for_status()

                if response.status_code == 204:
                    return None

                return response.json()

        except httpx.HTTPStatusError as exc:
            try:
                detail = exc.response.json().get(
                    "detail",
                    "Twin Engine request failed.",
                )
            except ValueError:
                detail = "Twin Engine request failed."

            raise HTTPException(
                status_code=exc.response.status_code,
                detail=detail,
            ) from exc

        except httpx.RequestError as exc:
            raise HTTPException(
                status_code=503,
                detail="Twin Engine service is unavailable.",
            ) from exc

    async def register_patient(self, data: dict):
        return await self._request(
            "POST", "/patients/", data
        )

    async def update_patient(self, patient_id: str, data: dict):
        return await self._request(
            "PATCH",
            f"/patients/{patient_id}",
            data,
        )

    async def delete_patient(self, patient_id: str):
        return await self._request("DELETE", f"/patients/{patient_id}")

    async def get_patient(self, patient_id: str):
        return await self._request(
            "GET", f"/patients/{patient_id}"
        )

    async def get_patient_by_code(self, patient_code: str):
        return await self._request(
            "GET", f"/patients/code/{patient_code}"
        )

    async def create_twin(self, data: dict):
        return await self._request(
            "POST", "/twins/", data
        )

    async def get_twin(self, twin_id: str):
        return await self._request(
            "GET", f"/twins/{twin_id}"
        )

    async def get_twin_by_patient(self, patient_id: str):
        return await self._request(
            "GET", f"/twins/patient/{patient_id}"
        )

    async def create_state(self, twin_id: str, data: dict):
        return await self._request(
            "POST", f"/twins/{twin_id}/states", data
        )

    async def get_state_history(self, twin_id: str):
        return await self._request(
            "GET", f"/twins/{twin_id}/states"
        )

    async def get_current_state(self, twin_id: str):
        return await self._request(
            "GET", f"/twins/{twin_id}/states/current"
        )

    async def add_observation(self, twin_id: str, data: dict):
        return await self._request(
            "POST", f"/twins/{twin_id}/observations", data
        )

    async def get_observations(self, twin_id: str):
        return await self._request(
            "GET", f"/twins/{twin_id}/observations"
        )

    async def add_timeline_event(self, twin_id: str, data: dict):
        return await self._request(
            "POST", f"/twins/{twin_id}/timeline", data
        )

    async def get_timeline(self, twin_id: str):
        return await self._request(
            "GET", f"/twins/{twin_id}/timeline"
        )


twin_engine_client = TwinEngineClient()
