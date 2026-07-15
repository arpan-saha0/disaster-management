from pydantic import BaseModel, Field
from typing import Optional, List


class FloodPredictRequest(BaseModel):
    rainfall_mm: float = Field(..., ge=0, description="Rainfall in mm over last 24 hours")
    river_level_m: float = Field(..., ge=0, description="River level in meters above normal")
    soil_saturation_pct: float = Field(..., ge=0, le=100, description="Soil saturation percentage")
    location: Optional[str] = Field(None, description="Optional location label")


class FloodPredictResponse(BaseModel):
    location: Optional[str]
    rainfall_mm: float
    river_level_m: float
    soil_saturation_pct: float
    score: int
    max_score: int
    risk_level: str
    reasoning: List[str]
