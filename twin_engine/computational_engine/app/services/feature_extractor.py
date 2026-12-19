from typing import Any


def extract_features(twin_data: dict) -> dict:
    observations = twin_data.get("observations", [])
    current_state = twin_data.get("current_state")

    biomarker_features = []
    measurement_features = []
    data_quality = []

    for observation in observations:
        name = observation.get("observation_name")
        value = observation.get("value")
        unit = observation.get("unit")

        feature = {
            "name": name,
            "value": value,
            "unit": unit,
            "observed_at": observation.get("observed_at"),
            "verification_status": observation.get(
                "verification_status", "unknown"
            ),
        }

        observation_type = observation.get("observation_type", "").lower()

        if observation_type == "biomarker":
            biomarker_features.append(feature)

        elif observation_type in ("measurement", "tumour_measurement"):
            measurement_features.append(feature)

        if feature["verification_status"] != "verified":
            data_quality.append({
                "observation": name,
                "issue": "Observation is not verified",
                "status": feature["verification_status"],
            })

    return {
        "twin_id": twin_data.get("twin_id"),
        "current_state": current_state,
        "biomarkers": biomarker_features,
        "measurements": measurement_features,
        "data_quality": {
            "total_observations": len(observations),
            "unverified_observations": len(data_quality),
            "issues": data_quality,
        },
        "timeline_events": twin_data.get("timeline", []),
    }