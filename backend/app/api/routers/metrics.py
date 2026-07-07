from fastapi import APIRouter, status
from typing import Dict, Any, List
from datetime import datetime

from app.schemas.analysis import AnalysisResponse

router = APIRouter(tags=["metrics-and-logs"])

@router.get("/dashboard", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def get_dashboard_metrics():
    """
    GET /api/v1/dashboard endpoint returning SOC statistics.
    Conforms to the unified analysis response schema.
    """
    from app.database.connection import get_all_scans
    scans = await get_all_scans()
    
    # Calculate counts dynamically using scans only
    total_scans = len(scans)
    threats_detected = sum(1 for s in scans if s.get("risk_score", 0) >= 40)
    safe_scans = total_scans - threats_detected
    critical_threats = sum(1 for s in scans if s.get("risk_score", 0) >= 85)
    
    qr_scans = sum(1 for s in scans if s.get("module") == "qr-shield")
    fake_job_detections = sum(1 for s in scans if s.get("module") == "job-shield")
    telegram_analyses = sum(1 for s in scans if s.get("module") == "telegram-shield")
    
    # Average Risk Score
    avg_risk = sum(s.get("risk_score", 0) for s in scans) / total_scans if total_scans > 0 else 0.0
    
    # Calculate confidence dynamically
    if scans:
        avg_conf = sum(s.get("confidence", 0.9) for s in scans) / len(scans)
    else:
        avg_conf = 0.0
        
    metadata = {
        "total_scans": total_scans,
        "threats_detected": threats_detected,
        "safe_scans": safe_scans,
        "average_ai_confidence": avg_conf,
        "qr_scans": qr_scans,
        "fake_job_detections": fake_job_detections,
        "telegram_analyses": telegram_analyses,
        "critical_threats": critical_threats,
        "avg_risk": avg_risk,
        "timestamp": datetime.utcnow().isoformat()
    }
    
    return AnalysisResponse(
        scan_id="SS-DASHBOARD-METRICS",
        module="dashboard",
        category="SOC Global Summary",
        risk_score=int(avg_risk),
        confidence=avg_conf,
        severity="High",
        threat_level="High Suspicion",
        indicators=[
            f"Total Scans processed: {total_scans}",
            f"Active Threats Blocked: {threats_detected}",
            f"Safe payloads validated: {safe_scans}"
        ],
        recommendations=[
            "Ensure low-latency REST developer gateways are operating optimally.",
            "Run platform compliance health checks daily."
        ],
        metadata=metadata,
        explanation="The global SOC threat status is at elevated alert levels. Financial scam categories show anomalous detection rates.",
        timeline=[{"step": "Metrics Synced", "timestamp": datetime.utcnow().isoformat()}]
    )

@router.get("/analytics", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def get_analytics_metrics():
    """
    GET /api/v1/analytics endpoint returning threat profiles.
    Conforms to the unified analysis response schema.
    """
    from app.database.connection import get_all_scans
    scans = await get_all_scans()
    
    new_whatsapp = sum(1 for s in scans if s.get("module") == "message-shield")
    new_telegram = sum(1 for s in scans if s.get("module") == "telegram-shield")
    new_email = sum(1 for s in scans if s.get("module") == "job-shield")
    new_url = sum(1 for s in scans if s.get("module") == "link-shield")
    new_qr = sum(1 for s in scans if s.get("module") == "qr-shield")
    
    new_critical = sum(1 for s in scans if s.get("severity") in ["CRITICAL", "Critical"])
    new_high = sum(1 for s in scans if s.get("severity") in ["HIGH", "High"])
    new_medium = sum(1 for s in scans if s.get("severity") in ["MEDIUM", "Medium"])
    new_low = sum(1 for s in scans if s.get("severity") in ["LOW", "Low"])
    new_safe = sum(1 for s in scans if s.get("severity") in ["SAFE", "Safe", "Low"])
    
    urgency_count = sum(1 for s in scans if "urgency" in s.get("explanation", "").lower())
    lexical_count = len(scans)
    domain_count = sum(1 for s in scans if "domain" in s.get("explanation", "").lower())
    
    metadata = {
        "platform_detections": {
            "Message Shield": new_whatsapp,
            "Link Shield": new_url,
            "QR Shield": new_qr,
            "Job Shield": new_email,
            "Telegram Shield": new_telegram
        },
        "threat_severity_donut": {
            "Critical": new_critical,
            "High": new_high,
            "Medium": new_medium,
            "Low": new_low,
            "Safe": new_safe
        },
        "radar_threat_profile": {
            "Urgency": min(100, urgency_count * 15),
            "Lexical Risk": min(100, lexical_count * 10),
            "Domain Spoof": min(100, domain_count * 12),
            "Metadata": 45 if len(scans) > 0 else 0,
            "Web3 Risk": 60 if len(scans) > 0 else 0
        },
        "timestamp": datetime.utcnow().isoformat()
    }
    
    return AnalysisResponse(
        scan_id="SS-ANALYTICS-METRICS",
        module="analytics",
        category="Advanced Threat Profiles",
        risk_score=92,
        confidence=0.96,
        severity="Critical",
        threat_level="Critical Threat",
        indicators=[
            "Platform threat vector scan complete."
        ],
        recommendations=[
            "Implement synthetic voice and deepfake video filters.",
            "Enable strict credential skimming overlays."
        ],
        metadata=metadata,
        explanation="Analytics indicate Web3 smart contract risks and domain spoof overlays are the primary vectors of attack.",
        timeline=[{"step": "Metrics Synced", "timestamp": datetime.utcnow().isoformat()}]
    )

@router.get("/history", response_model=AnalysisResponse, status_code=status.HTTP_200_OK)
async def get_history_logs():
    """
    GET /api/v1/history endpoint returning audit trace logs.
    Conforms to the unified analysis response schema.
    """
    from app.database.connection import get_all_scans
    scans = await get_all_scans()
    
    mapped_history = []
    for s in scans:
        features_dict = s.get("metadata", {}).get("features_extracted", {})
        target_payload = features_dict.get("clean_text") or s.get("explanation", "")
        if not target_payload and "metadata" in s:
            target_payload = s["metadata"].get("inputType", "") + " " + s.get("scan_id", "")
        if not target_payload:
            target_payload = s.get("category", "General Security Scan")

        mapped_history.append({
            "id": s["scan_id"],
            "target": target_payload[:80] + ("..." if len(target_payload) > 80 else ""),
            "type": s["category"],
            "score": s["risk_score"],
            "status": s["severity"].capitalize(),
            "date": "Just now"
        })
        
    metadata = {
        "history": mapped_history,
        "timestamp": datetime.utcnow().isoformat()
    }
    
    return AnalysisResponse(
        scan_id="SS-HISTORY-METRICS",
        module="history",
        category="Threat Audit History Registry",
        risk_score=0,
        confidence=1.0,
        severity="Low",
        threat_level="Safe Payload",
        indicators=[],
        recommendations=[],
        metadata=metadata,
        explanation="No active anomalies detected in logs. Session logs matching registry values retrieved successfully.",
        timeline=[{"step": "Metrics Synced", "timestamp": datetime.utcnow().isoformat()}]
    )

@router.delete("/history/{scan_id}", status_code=status.HTTP_200_OK)
async def delete_history_item(scan_id: str):
    """
    DELETE /api/v1/history/{scan_id} endpoint to delete a specific scan record.
    """
    from app.database.connection import db_manager
    import app.database.connection as conn
    
    if db_manager.db is not None:
        try:
            await db_manager.db.scans.delete_one({"scan_id": scan_id})
            return {"status": "success", "message": f"Deleted scan {scan_id} from MongoDB."}
        except Exception as e:
            pass
            
    # Fallback to in-memory list
    conn.in_memory_scans = [s for s in conn.in_memory_scans if s.get("scan_id") != scan_id]
    return {"status": "success", "message": f"Deleted scan {scan_id} from in-memory fallback list."}

@router.delete("/history", status_code=status.HTTP_200_OK)
async def clear_history():
    """
    DELETE /api/v1/history endpoint to clear all scan records.
    """
    from app.database.connection import db_manager
    import app.database.connection as conn
    
    if db_manager.db is not None:
        try:
            await db_manager.db.scans.delete_many({})
            return {"status": "success", "message": "Cleared all scans from MongoDB."}
        except Exception as e:
            pass
            
    # Fallback to in-memory list
    conn.in_memory_scans.clear()
    return {"status": "success", "message": "Cleared all scans from in-memory fallback list."}
