from typing import Dict, Any, List

class ThreatIntelEngine:
    @staticmethod
    def analyze(payload: str, module: str) -> Dict[str, Any]:
        """
        Mock Threat Intelligence Engine.
        Scans payload strings for known bad signatures and returns matching records.
        """
        payload_lower = payload.lower()
        matched_indicators = []
        category = "Unknown Vector"

        if module == "message-shield":
            category = "Social Engineering"
            if any(word in payload_lower for word in ["urgency", "immediate", "verify", "act now"]):
                matched_indicators.append({
                    "severity": "High",
                    "description": "High linguistic urgency tags detected",
                    "status": "FLAGGED"
                })
            if any(word in payload_lower for word in ["gift card", "claim", "prize"]):
                matched_indicators.append({
                    "severity": "High",
                    "description": "Financial bait patterns matched",
                    "status": "FLAGGED"
                })
        elif module == "link-shield":
            category = "Phishing Redirect Link"
            if any(word in payload_lower for word in ["paypal", "secure", "auth", "login"]):
                matched_indicators.append({
                    "severity": "Critical",
                    "description": "Typosquatting brand name in URL path",
                    "status": "FLAGGED"
                })
            if any(word in payload_lower for word in [".net", "redirect", "bit.ly"]):
                matched_indicators.append({
                    "severity": "High",
                    "description": "High-risk domain registry extension",
                    "status": "FLAGGED"
                })
        elif module == "qr-shield":
            category = "Malicious QR Code"
            if any(word in payload_lower for word in ["upi", "pay", "transfer"]):
                matched_indicators.append({
                    "severity": "High",
                    "description": "Suspicious UPI configuration protocol",
                    "status": "FLAGGED"
                })
            if any(word in payload_lower for word in ["wep", "guest", "wifi"]):
                matched_indicators.append({
                    "severity": "Medium",
                    "description": "Unencrypted guest WiFi credentials mapping",
                    "status": "WARNING"
                })
        elif module == "job-shield":
            category = "Fake Recruitment Offer"
            if any(word in payload_lower for word in ["training", "fee", "deposit", "pay upfront"]):
                matched_indicators.append({
                    "severity": "High",
                    "description": "Advance-fee training requirement matched",
                    "status": "FLAGGED"
                })
            if any(word in payload_lower for word in ["telegram", "whatsapp"]):
                matched_indicators.append({
                    "severity": "Medium",
                    "description": "Off-platform recruitment communication channel",
                    "status": "WARNING"
                })
        elif module == "telegram-shield":
            category = "VIP Signal Scam"
            if any(word in payload_lower for word in ["guarantee", "profit", "pump", "crypto"]):
                matched_indicators.append({
                    "severity": "Critical",
                    "description": "High-yield investment guarantee claims",
                    "status": "FLAGGED"
                })
            if "invite" in payload_lower:
                matched_indicators.append({
                    "severity": "Low",
                    "description": "Public channel group sharing tracking",
                    "status": "MONITORED"
                })

        # Fallback if safe
        if not matched_indicators:
            matched_indicators.append({
                "severity": "Low",
                "description": "No immediate signature match found. Safe heuristics active.",
                "status": "SAFE"
            })
            category = "Verified Clean Payload"

        return {
            "category": category,
            "indicators": matched_indicators
        }
