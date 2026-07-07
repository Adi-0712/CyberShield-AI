class ExplanationEngine:
    @staticmethod
    def explain(category: str, severity: str, indicators_desc: list) -> str:
        """
        Mock Explainable AI Engine (XAI).
        Converts flags and metrics into plain-English conversational risk descriptions.
        """
        if severity in ["Critical", "High"]:
            return (
                f"Flagged as {category} threat vector. The input incorporates patterns "
                f"matching known security anomalies: {', '.join(indicators_desc)}. "
                f"Explainable heuristics indicate a direct attempt to bypass typical onboarding protocols "
                f"or capture credentials."
            )
        elif severity == "Medium":
            return (
                f"Suspicious activity verified: {category}. Heuristics matched anomalous attributes: "
                f"{', '.join(indicators_desc)}. Alert levels are elevated. Exercise caution before proceeding."
            )
        else:
            return (
                f"No security threats identified. Heuristics return low risk indicator thresholds. "
                f"The payload was verified clean."
            )
