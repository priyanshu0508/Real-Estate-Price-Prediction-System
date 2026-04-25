import os
import pickle
import pandas as pd
import uuid
from datetime import datetime
from backend.models.ml_models import PropertyRequest, PredictionResponse

class PredictionService:
    def __init__(self):
        self.model = None
        self.preprocessor = None
        self._load_model()
        
    def _load_model(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        model_path = os.path.join(base_dir, 'models', 'production_model.pkl')
        preprocessor_path = os.path.join(base_dir, 'models', 'preprocessor.pkl')
        
        try:
            if os.path.exists(model_path):
                with open(model_path, 'rb') as f:
                    self.model = pickle.load(f)
            if os.path.exists(preprocessor_path):
                import joblib
                self.preprocessor = joblib.load(preprocessor_path)
        except Exception as e:
            print(f"Error loading model: {e}")
            
    def predict(self, request: PropertyRequest) -> PredictionResponse:
        if self.model is None or self.preprocessor is None:
            raise ValueError("Machine Learning model or Preprocessor not loaded. Please ensure the training pipeline has been executed.")
        
        input_df = pd.DataFrame([{
                'Area': request.area,
                'Bedrooms': request.bedrooms,
                'Bathrooms': request.bathrooms,
                'Age': request.age,
                'Location': request.location,
                'Property_Type': request.property_type
            }])
            
        # Preprocess
        processed_input = self.preprocessor.transform(input_df)
        prediction = self.model.predict(processed_input)[0]
            
        margin = float(prediction) * 0.10
        
        return PredictionResponse(
            prediction_id=str(uuid.uuid4()),
            timestamp=datetime.now().isoformat(),
            predicted_price=round(float(prediction), 2),
            currency="INR",
            confidence_interval={
                "lower_bound": round(float(prediction) - margin, 2),
                "upper_bound": round(float(prediction) + margin, 2)
            },
            model_version="1.0.0",
            metadata={
                "area_sqft": request.area,
                "location": request.location,
                "property_type": request.property_type
            }
        )

# Dependency injection helper
prediction_service = PredictionService()

def get_prediction_service():
    return prediction_service
