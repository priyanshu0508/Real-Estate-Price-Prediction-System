from pydantic import BaseModel
from typing import Dict, Any, Optional

class PropertyRequest(BaseModel):
    area: float
    bedrooms: int
    bathrooms: int
    age: int
    location: str
    property_type: str

class ConfidenceInterval(BaseModel):
    lower_bound: float
    upper_bound: float

class PredictionResponse(BaseModel):
    prediction_id: str
    timestamp: str
    predicted_price: float
    currency: str
    confidence_interval: ConfidenceInterval
    model_version: str
    metadata: Dict[str, Any]
