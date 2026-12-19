from datetime import datetime, timezone


def analyze_features(features: dict) -> dict:
    biomarkers = features.get("biomarkers", [])
    measurements = features.get("measurements", [])
    data_quality = features.get("data_quality", {})
    timeline_events = features.get("timeline_events", [])

    # 1. Biomarker analysis
    biomarker_summary = []

    for biomarker in biomarkers:
        biomarker_summary.append({
            "name": biomarker["name"],
            "value": biomarker["value"],
            "unit": biomarker["unit"],
            "verification_status": biomarker["verification_status"],
        })

    # 2. Tumour measurement analysis
    measurement_summary = []

    for measurement in measurements:
        measurement_summary.append({
            "name": measurement["name"],
            "value": measurement["value"],
            "unit": measurement["unit"],
            "verification_status": measurement["verification_status"],
        })

    # 3. Data quality assessment
    total = data_quality.get("total_observations", 0)
    unverified = data_quality.get("unverified_observations", 0)

    verified = total - unverified

    if total == 0:
        quality_status = "no_observation_data"
    elif unverified == 0:
        quality_status = "all_observations_verified"
    elif verified == 0:
        quality_status = "all_observations_unverified"
    else:
        quality_status = "partially_verified"

    # 4. Timeline analysis
    timeline_summary = {
        "total_events": len(timeline_events),
        "event_types": list({
            event.get("event_type", "unknown")
            for event in timeline_events
        }),
    }

    # 5. Generate computation result
    return {
        "analysis_timestamp": datetime.now(timezone.utc).isoformat(),
        "biomarker_analysis": {
            "total_biomarkers": len(biomarker_summary),
            "results": biomarker_summary,
        },
        "measurement_analysis": {
            "total_measurements": len(measurement_summary),
            "results": measurement_summary,
        },
        "data_quality_analysis": {
            "total_observations": total,
            "verified_observations": verified,
            "unverified_observations": unverified,
            "status": quality_status,
            "issues": data_quality.get("issues", []),
        },
        "timeline_analysis": timeline_summary,
        "interpretation": (
            "Descriptive analysis of Digital Twin data. "
            "This result is not a clinical diagnosis or cancer prediction."
        ),
    }