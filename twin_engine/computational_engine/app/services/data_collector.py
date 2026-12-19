import asyncio

from app.clients.twin_engine_client import twin_engine_client


async def collect_twin_data(twin_id: str) -> dict:
    current_state, observations, timeline = await asyncio.gather(
        twin_engine_client.get_current_state(twin_id),
        twin_engine_client.get_observations(twin_id),
        twin_engine_client.get_timeline(twin_id),
    )

    return {
        "twin_id": twin_id,
        "current_state": current_state,
        "observations": observations,
        "timeline": timeline,
    }