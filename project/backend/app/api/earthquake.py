from fastapi import APIRouter, HTTPException, Query

from app.schemas.earthquake import EarthquakeListResponse
from app.services.earthquake_service import fetch_recent_earthquakes

router = APIRouter(prefix="/api/earthquake", tags=["Earthquake"])


@router.get("/recent", response_model=EarthquakeListResponse)
def get_recent_earthquakes(
    min_magnitude: float = Query(0.0, ge=0, description="Minimum magnitude filter"),
    limit: int = Query(50, ge=1, le=200, description="Max number of results"),
):
    try:
        return fetch_recent_earthquakes(min_magnitude=min_magnitude, limit=limit)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch USGS data: {str(e)}")
