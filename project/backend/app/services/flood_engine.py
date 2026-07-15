from app.schemas.flood import FloodPredictRequest, FloodPredictResponse


def _rainfall_points(mm: float):
    if mm < 50:
        return 0, f"Rainfall {mm}mm is low (< 50mm)"
    elif mm < 100:
        return 1, f"Rainfall {mm}mm is moderate (50-100mm)"
    elif mm < 200:
        return 2, f"Rainfall {mm}mm is heavy (100-200mm)"
    else:
        return 3, f"Rainfall {mm}mm is extreme (> 200mm)"


def _river_level_points(m: float):
    if m < 1:
        return 0, f"River level {m}m above normal is within safe range"
    elif m < 2:
        return 1, f"River level {m}m above normal is elevated"
    elif m < 4:
        return 2, f"River level {m}m above normal is high"
    else:
        return 3, f"River level {m}m above normal is critical"


def _soil_saturation_points(pct: float):
    if pct < 40:
        return 0, f"Soil saturation {pct}% is low, good absorption capacity"
    elif pct < 70:
        return 1, f"Soil saturation {pct}% is moderate"
    elif pct < 90:
        return 2, f"Soil saturation {pct}% is high, limited absorption"
    else:
        return 3, f"Soil saturation {pct}% is near-total, minimal absorption capacity"


def _score_to_risk_level(score: int) -> str:
    if score <= 2:
        return "Low"
    elif score <= 5:
        return "Medium"
    elif score <= 7:
        return "High"
    else:
        return "Severe"


def predict_flood_risk(payload: FloodPredictRequest) -> FloodPredictResponse:
    rain_pts, rain_reason = _rainfall_points(payload.rainfall_mm)
    river_pts, river_reason = _river_level_points(payload.river_level_m)
    soil_pts, soil_reason = _soil_saturation_points(payload.soil_saturation_pct)

    total_score = rain_pts + river_pts + soil_pts
    risk_level = _score_to_risk_level(total_score)

    return FloodPredictResponse(
        location=payload.location,
        rainfall_mm=payload.rainfall_mm,
        river_level_m=payload.river_level_m,
        soil_saturation_pct=payload.soil_saturation_pct,
        score=total_score,
        max_score=9,
        risk_level=risk_level,
        reasoning=[rain_reason, river_reason, soil_reason],
    )
