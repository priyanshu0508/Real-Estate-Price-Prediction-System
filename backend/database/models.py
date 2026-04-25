from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.orm import declarative_base
from datetime import datetime

Base = declarative_base()

class PredictionRequest(Base):
    __tablename__ = "prediction_requests"

    id = Column(Integer, primary_key=True, index=True)
    prediction_id = Column(String, unique=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    area = Column(Float)
    bedrooms = Column(Integer)
    bathrooms = Column(Integer)
    age = Column(Integer)
    location = Column(String)
    property_type = Column(String)
    
    predicted_price = Column(Float)
