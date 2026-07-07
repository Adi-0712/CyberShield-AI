from typing import List
from app.threat_knowledge_base.loader import tkb

class RecommendationEngine:
    @staticmethod
    def get_recommendations(category: str, severity: str) -> List[str]:
        """
        Compiles dynamic threat mitigation recommendation points based on category.
        Coordinates answers with the central Threat Knowledge Base.
        """
        profile = tkb.threat_profiles.get(category, {})
        recommendations = profile.get("suggested_recommendations", [])
        
        if not recommendations:
            # Heuristics fallback maps
            if category in ["Job Scam", "Fake Job"]:
                recommendations = [
                    "Never pay registration or recruitment fees. Reputable employers cover all onboarding charges.",
                    "Verify company registration status with local registry databases.",
                    "Cross-reference vacancies on official corporate careers pages."
                ]
            elif category == "Telegram Scam":
                recommendations = [
                    "Avoid joining unverified groups promoting high-yield signal algorithms.",
                    "Do not click invite links leading off-platform.",
                    "Verify administrator handles before sharing credentials."
                ]
            elif severity in ["CRITICAL", "HIGH", "Critical", "High"]:
                recommendations = [
                    "Do not submit details or enter authentication credentials.",
                    "Report target to security administration teams."
                ]
            else:
                recommendations = [
                    "Proceed with standard security caution."
                ]
                
        return recommendations
