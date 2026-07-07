from pydantic import BaseModel, Field
from typing import Dict, Any, List

class MessageAnalysisRequest(BaseModel):
    text: str = Field(..., description="Message text content to analyze")

class UrlAnalysisRequest(BaseModel):
    url: str = Field(..., description="URL destination address to analyze")

class QrAnalysisRequest(BaseModel):
    qr_data: str = Field(..., description="Decoded QR payload or image data string")

class JobAnalysisRequest(BaseModel):
    text: str = Field(..., description="Recruitment post details or pasted job description")

class TelegramAnalysisRequest(BaseModel):
    invite_link: str = Field(..., description="Telegram channel invite link or description")

class TimelineItem(BaseModel):
    step: str
    timestamp: str

class AnalysisResponse(BaseModel):
    scan_id: str
    module: str
    category: str
    risk_score: int
    confidence: float
    severity: str
    threat_level: str = "Safe"
    indicators: List[str] = []
    recommendations: List[str] = []
    metadata: Dict[str, Any] = {}
    explanation: str = ""
    timeline: List[TimelineItem] = []
