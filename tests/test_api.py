from fastapi.testclient import TestClient
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}

def test_prediction_invalid_input():
    response = client.post(
        "/api/v1/predict",
        json={
            "area": -100,
            "bedrooms": 3,
            "bathrooms": 2,
            "age": 5,
            "location": "Suburb",
            "property_type": "House"
        }
    )
    assert response.status_code == 400
