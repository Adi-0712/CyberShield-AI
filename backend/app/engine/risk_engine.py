from typing import Dict, Any
from app.threat_knowledge_base.loader import tkb

class RiskEngine:
    @staticmethod
    def calculate_risk(normalized_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Weighted calculations determining risk scores and threat levels.
        Integrates dynamic classification categories with the Threat Knowledge Base.
        """
        weights = normalized_data.get("weights", {})
        rule_w = weights.get("rule_weight", 0)
        feat_w = weights.get("feature_weight", 0)
        mod_w = weights.get("module_weight", 0)

        # Threat Score = Rule Weight + Feature Weight + Module Weight
        raw_score = rule_w + feat_w + mod_w
        threat_score = min(max(raw_score, 0), 100)
        
        category = normalized_data.get("category", "Unknown")
        confidence = normalized_data.get("confidence", 0.8)
        
        # Calculate baseline severity from score
        if threat_score >= 80:
            severity = "Critical"
            threat_level = "Critical Threat"
        elif threat_score >= 50:
            severity = "High"
            threat_level = "High Suspicion"
        elif threat_score >= 25:
            severity = "Medium"
            threat_level = "Medium Suspicion"
        else:
            severity = "Low"
            threat_level = "Safe Payload"

        # Cross-reference baseline severity with threat profiles in TKB
        profile = tkb.threat_profiles.get(category)
        if profile:
            profile_sev = profile.get("severity", "SAFE")
            sev_map = {"CRITICAL": "Critical", "HIGH": "High", "MEDIUM": "Medium", "SAFE": "Low"}
            mapped_sev = sev_map.get(profile_sev, "Low")
            
            # Promotes severity if profile indicates a higher threat tier than the score itself
            severity_tiers = ["Low", "Medium", "High", "Critical"]
            if severity_tiers.index(mapped_sev) > severity_tiers.index(severity):
                severity = mapped_sev
                if severity == "Critical":
                    threat_level = "Critical Threat"
                elif severity == "High":
                    threat_level = "High Suspicion"
                elif severity == "Medium":
                    threat_level = "Medium Suspicion"
                else:
                    threat_level = "Safe Payload"

        return {
            "risk_score": threat_score,
            "threat_level": threat_level,
            "confidence": confidence,
            "severity": severity,
            "category": category
        }
