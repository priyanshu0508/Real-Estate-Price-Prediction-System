from fastapi import APIRouter, HTTPException, Depends
from typing import Dict, Any
import logging
from backend.models.ml_models import PropertyRequest, PredictionResponse
from backend.services.prediction_service import get_prediction_service, PredictionService
from backend.database.db_setup import get_db
from backend.database.models import PredictionRequest as DBPredictionRequest
from sqlalchemy.orm import Session
from datetime import datetime
from prometheus_client import Counter, Histogram

router = APIRouter()
logger = logging.getLogger(__name__)

# Prometheus metrics
PREDICTION_COUNTER = Counter('predictions_total', 'Total predictions made')
PREDICTION_LATENCY = Histogram('prediction_latency_seconds', 'Prediction latency')

@router.post("/predict", response_model=PredictionResponse)
@PREDICTION_LATENCY.time()
def predict_price(request: PropertyRequest, service: PredictionService = Depends(get_prediction_service), db: Session = Depends(get_db)):
    """Production prediction endpoint"""
    try:
        PREDICTION_COUNTER.inc()
        
        # Validate input
        if request.area <= 0:
            raise HTTPException(status_code=400, detail="Area must be positive")
            
        prediction_result = service.predict(request)
        
        # Log to PostgreSQL database securely
        db_record = DBPredictionRequest(
            prediction_id=prediction_result.prediction_id,
            timestamp=datetime.fromisoformat(prediction_result.timestamp),
            area=request.area,
            bedrooms=request.bedrooms,
            bathrooms=request.bathrooms,
            age=request.age,
            location=request.location,
            property_type=request.property_type,
            predicted_price=prediction_result.predicted_price
        )
        db.add(db_record)
        db.commit()
        
        return prediction_result
        
    except ValueError as val_e:
        raise HTTPException(status_code=400, detail=str(val_e))
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")
