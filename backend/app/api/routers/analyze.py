from fastapi import APIRouter, status

from app.schemas.analysis import (
    MessageAnalysisRequest,
    UrlAnalysisRequest,
    QrAnalysisRequest,
    JobAnalysisRequest,
    TelegramAnalysisRequest,
    AnalysisResponse
)
from app.services.threat_service import ThreatAnalysisService

router = APIRouter(prefix="/analyze", tags=["threat-analysis"])

@router.post("/message", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def analyze_message(req: MessageAnalysisRequest):
    return await ThreatAnalysisService.evaluate_threat(req.text, "message-shield")

@router.post("/url", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def analyze_url(req: UrlAnalysisRequest):
    return await ThreatAnalysisService.evaluate_threat(req.url, "link-shield")

@router.post("/qr", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def analyze_qr(req: QrAnalysisRequest):
    return await ThreatAnalysisService.evaluate_threat(req.qr_data, "qr-shield")

@router.post("/job", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def analyze_job(req: JobAnalysisRequest):
    return await ThreatAnalysisService.evaluate_threat(req.text, "job-shield")

@router.post("/telegram", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def analyze_telegram(req: TelegramAnalysisRequest):
    return await ThreatAnalysisService.evaluate_threat(req.invite_link, "telegram-shield")
