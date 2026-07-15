from pydantic import BaseModel
from typing import Optional, List


class EarthquakeItem(BaseModel):
    id: str
    place: str
    magnitude: Optional[float]
    depth_km: Optional[float]
    time: str
    latitude: float
    longitude: float
    url: str
    severity: str


class EarthquakeListResponse(BaseModel):
    count: int
    earthquakes: List[EarthquakeItem]
