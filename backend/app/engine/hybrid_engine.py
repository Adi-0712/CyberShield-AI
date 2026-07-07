from typing import Dict, Any, List
from pydantic import BaseModel
import logging

from app.engine.correlation_engine import CorrelationEngine
from app.engine.decision_engine import DecisionEngine
from app.engine.confidence_engine import ConfidenceEngine
from app.engine.severity_engine import SeverityEngine
from app.engine.recommendation_engine import RecommendationEngine

logger = logging.getLogger("app")

class HybridIntelligenceEngine:
    @staticmethod
    def evaluate_hybrid(
        payload: str,
        module: str,
        features: BaseModel,
        matched_rules: List[Dict[str, Any]],
        rule_weight: float,
        feature_weight: float,
        module_weight: float
    ) -> Dict[str, Any]:
        """
        Unifies extracted features, TKB rule matches, and signature vectors.
        Resolves threat assessments using decision, correlation, confidence,
        severity, and recommendation engines.
        """
        logger.info("HIE: Initiating unified threat assessment...")
        features_dict = features.model_dump()
        
        # 1. Run Correlation Analysis
        logger.info("HIE: Invoking Correlation Engine...")
        correlation_res = CorrelationEngine.correlate_indicators(features_dict)
        rule_weight += correlation_res["rule_boost"]
        
        # 2. Run Decision Engine (Category + Secondary categories)
        logger.info("HIE: Invoking Decision Engine...")
        decision_res = DecisionEngine.classify_categories(payload, correlation_res)
        
        # 3. Calculate Risk Score
        total_score = min(max(rule_weight + feature_weight + module_weight, 0.0), 100.0)
        
        # 4. Resolve Severity
        logger.info("HIE: Invoking Severity Engine...")
        severity = SeverityEngine.map_severity(total_score)
        
        # 5. Resolve Confidence
        logger.info("HIE: Invoking Confidence Engine...")
        confidence = ConfidenceEngine.calculate_confidence(
            matched_rules=matched_rules,
            features_dict=features_dict,
            matched_patterns=correlation_res["correlated_alerts"]
        )
        
        # 6. Resolve Recommendations
        logger.info("HIE: Invoking Recommendation Engine...")
        recommendations = RecommendationEngine.get_recommendations(decision_res["category"], severity)
        
        return {
            "category": decision_res["category"],
            "secondary_categories": decision_res["secondary_categories"],
            "risk_score": total_score,
            "confidence": confidence,
            "severity": severity,
            "threat_indicators": correlation_res["correlated_alerts"],
            "recommendations": recommendations
        }
