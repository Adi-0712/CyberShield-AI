class SeverityEngine:
    @staticmethod
    def map_severity(risk_score: float) -> str:
        """
        Maps numerical threat risk scores (0-100) to standard severity strings.
        Uses configurable threshold parameters.
        """
        # Configurable thresholds
        SAFE_THRESHOLD = 15
        LOW_THRESHOLD = 40
        MEDIUM_THRESHOLD = 60
        HIGH_THRESHOLD = 85
        
        if risk_score < SAFE_THRESHOLD:
            return "SAFE"
        elif risk_score < LOW_THRESHOLD:
            return "LOW"
        elif risk_score < MEDIUM_THRESHOLD:
            return "MEDIUM"
        elif risk_score < HIGH_THRESHOLD:
            return "HIGH"
        else:
            return "CRITICAL"
