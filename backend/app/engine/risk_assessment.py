from typing import Dict, Any, List

class RiskAssessmentEngine:
    @staticmethod
    def calculate_risk(indicators: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Mock Risk Assessment Engine.
        Aggregates threat indicators to calculate numerical risk scores and severities.
        """
        if not indicators:
            return {
                "risk_score": 10,
                "confidence": 0.95,
                "severity": "Low"
            }

        severities = [ind["severity"] for ind in indicators]
        
        if "Critical" in severities:
            risk_score = 95
            severity = "Critical"
            confidence = 0.96
        elif "High" in severities:
            risk_score = 84
            severity = "High"
            confidence = 0.90
        elif "Medium" in severities:
            risk_score = 55
            severity = "Medium"
            confidence = 0.85
        elif "Low" in severities:
            # Check if flagged as clean payload fallback
            if any(ind.get("status") == "SAFE" for ind in indicators):
                risk_score = 12
                severity = "Low"
                confidence = 0.98
            else:
                risk_score = 30
                severity = "Low"
                confidence = 0.88
        else:
            risk_score = 15
            severity = "Low"
            confidence = 0.92

        return {
            "risk_score": risk_score,
            "confidence": confidence,
            "severity": severity
        }
