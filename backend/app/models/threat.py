from pydantic import BaseModel, Field
from typing import Dict, Any, List
from datetime import datetime

class ThreatRecord(BaseModel):
    id: str = Field(None, alias="_id")
    module: str
    category: str
    risk_score: int
    confidence: float
    severity: str
    indicators: List[str]
    recommendations: List[str]
    metadata: Dict[str, Any]
    explanation: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
