from typing import Dict, Any
from pydantic import BaseModel
from app.threat_knowledge_base.loader import tkb

class ExplanationEngine:
    @staticmethod
    def generate_explanation(risk_res: Dict[str, Any], features: BaseModel, module: str) -> str:
        """
        Generate plain-English explanations showing exactly why risk indicators triggered.
        Integrates with the Threat Knowledge Base profiles and features.
        """
        severity = risk_res["severity"]
        category = risk_res["category"]
        feature_dict = features.model_dump()
        
        if severity == "Low":
            return (
                "CyberShield AI verified the payload content as safe. Heuristic flags and keywords "
                "reveal no indicators of threat vectors or social engineering markers."
            )
            
        # Get baseline profile details from TKB
        profile = tkb.threat_profiles.get(category, {})
        description = profile.get("description", "Payload does not match configured threat profiles.")
        typical_indicators = profile.get("indicators", [])
        
        # Build explanation bullet points dynamically
        reasons = []
        
        # Category matches
        if feature_dict.get("contains_urgency"):
            reasons.append("High-urgency language and immediate action tags detected.")
        if feature_dict.get("contains_otp"):
            reasons.append("Requests targeting authentication OTP validation codes.")
        if feature_dict.get("contains_employment_fee"):
            reasons.append("Advance fee job application or onboarding deposits detected.")
        if feature_dict.get("contains_banking"):
            reasons.append("Banking institutions credentials or login requests matched.")
        if feature_dict.get("contains_investment"):
            reasons.append("Guaranteed-return high-yield investment scheme claims.")
        if feature_dict.get("contains_telegram") or feature_dict.get("telegram_username"):
            reasons.append("Requests to route communications off-platform to Telegram handles.")
        if feature_dict.get("whatsapp_number"):
            reasons.append("Requests to contact recruiters on WhatsApp numbers.")
        if feature_dict.get("contains_phishing"):
            reasons.append("Linguistic patterns matching credentials harvesting or account updates.")
            
        # Formatting metrics
        if feature_dict.get("capital_letter_ratio", 0.0) > 0.3:
            reasons.append("Excessive use of capital letters (indicates forced urgency).")
        if feature_dict.get("suspicious_character_ratio", 0.0) > 0.15:
            reasons.append("High ratio of special characters (indicates character obfuscation).")
        if feature_dict.get("repeated_characters"):
            reasons.append("Repeated sequential characters found (indicates evasion tactics).")

        # Fallback to standard indicators if no customized triggers matched
        if not reasons:
            reasons = typical_indicators

        bullet_points = "\n".join(f"• {reason}" for reason in reasons)
        
        return (
            f"The message was classified as {category} because:\n\n"
            f"{bullet_points}\n\n"
            f"Profile Overview:\n{description}"
        )
