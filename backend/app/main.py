import logging
import time
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.config import settings
from app.api.routers.analyze import router as analyze_router
from app.api.routers.metrics import router as metrics_router
from app.database.connection import db_manager

# Configure structured system logger
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    handlers=[logging.StreamHandler()]
)
logger = logging.getLogger("app")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Establish db connection mock lifespan
    try:
        await db_manager.connect_db()
    except Exception as e:
        logger.error(f"Failed to connect to database manager: {e}")
    yield
    # Teardown connection client pools
    await db_manager.close_db()

app = FastAPI(
    title=settings.APP_NAME,
    description="Explainable AI-powered Cyber Threat Intelligence Platform API Gateway.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware mapping
allowed_origins = [o.strip() for o in settings.CORS_ORIGINS.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request logger middleware
@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    duration = time.time() - start_time
    logger.info(
        f"HTTP {request.method} {request.url.path} finished status={response.status_code} in {duration:.4f}s"
    )
    return response

# Custom exception handler conforming to response schema requirements
@app.exception_handler(Exception)
async def custom_global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception encountered: {exc}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "module": "api-gateway",
            "category": "System Exception",
            "risk_score": 100,
            "confidence": 0.0,
            "severity": "Critical",
            "indicators": ["INTERNAL_SERVER_ERROR"],
            "recommendations": ["Report incident payload and stack trace details to administrator."],
            "metadata": {"error_detail": str(exc)},
            "explanation": "An unhandled execution exception was triggered on the backend node router."
        }
    )

# System Health Check endpoint
@app.get("/health", tags=["system-status"])
async def health_check():
    return {
        "status": "healthy",
        "service": "CyberShield AI"
    }

# Mount versioned API routes under prefix /api/v1
app.include_router(analyze_router, prefix="/api/v1")
app.include_router(metrics_router, prefix="/api/v1")
