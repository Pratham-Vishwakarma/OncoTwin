from app.services.data_collector import collect_twin_data
from app.services.feature_extractor import extract_features
from app.services.analysis_engine import analyze_features


async def run_computation(twin_id: str) -> dict:
    # Step 1: Collect Digital Twin data
    twin_data = await collect_twin_data(twin_id)

    # Step 2: Extract structured features
    features = extract_features(twin_data)

    # Step 3: Analyse extracted features
    analysis = analyze_features(features)

    # Step 4: Return consolidated computation result
    return {
        "twin_id": twin_id,
        "computation_status": "completed",
        "input_summary": {
            "observations": len(twin_data.get("observations", [])),
            "timeline_events": len(twin_data.get("timeline", [])),
        },
        "features": features,
        "analysis": analysis,
    }