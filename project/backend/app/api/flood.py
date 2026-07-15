from fastapi import APIRouter

from app.schemas.flood import FloodPredictRequest, FloodPredictResponse
from app.services.flood_engine import predict_flood_risk

router = APIRouter(prefix="/api/flood", tags=["Flood Prediction"])


@router.post("/predict", response_model=FloodPredictResponse)
def predict(payload: FloodPredictRequest):
    return predict_flood_risk(payload)
