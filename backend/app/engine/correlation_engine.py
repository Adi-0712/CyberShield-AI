from typing import Dict, Any, List

class CorrelationEngine:
    @staticmethod
    def correlate_indicators(features_dict: Dict[str, Any]) -> Dict[str, Any]:
        """
        Scans extracted features to find correlated indicators representing
        sophisticated multi-vector attack profiles (without machine learning).
        """
        correlated_alerts = []
        rule_boost = 0
        detected_types = []

        # 1. Investment + Telegram Contact + High Return Promise
        has_investment_kw = features_dict.get("contains_investment", False)
        has_telegram = features_dict.get("contains_telegram", False) or bool(features_dict.get("telegram_username"))
        has_guarantee = features_dict.get("contains_guaranteed", False)
        if has_investment_kw and has_telegram and has_guarantee:
            correlated_alerts.append("Correlated: Investment keywords linked to off-platform Telegram handle with wealth-doubling claims.")
            rule_boost += 35
            detected_types.append("Investment Scam")

        # 2. OTP + Bank + Urgency
        has_otp = features_dict.get("contains_otp", False)
        has_banking = features_dict.get("contains_banking", False)
        has_urgency = features_dict.get("contains_urgency", False)
        if has_otp and has_banking and has_urgency:
            correlated_alerts.append("Correlated: Urgent banking request demanding OTP credentials transmission.")
            rule_boost += 45
            detected_types.append("Banking Scam")

        # 3. Training Fee + Telegram Username + Salary Too High (Salary Amount check)
        has_fee = features_dict.get("contains_employment_fee", False)
        has_high_salary = features_dict.get("salary_amount", 0.0) > 10000.0
        if has_fee and has_telegram and has_high_salary:
            correlated_alerts.append("Correlated: Unrealistic employment compensation requesting upfront training registration fees via Telegram contact.")
            rule_boost += 40
            detected_types.append("Fake Job")

        # 4. QR UPI + Unknown Merchant + Payment Request (upi ID or upi keyword)
        has_upi = features_dict.get("upi", False) or features_dict.get("upi_id") or "upi://" in str(features_dict).lower()
        has_payment_req = "pa=" in str(features_dict).lower() or "collect" in str(features_dict).lower()
        if has_upi and has_payment_req:
            correlated_alerts.append("Correlated: QR code containing a UPI payment merchant collection request.")
            rule_boost += 35
            detected_types.append("QR Fraud")

        return {
            "correlated_alerts": correlated_alerts,
            "rule_boost": rule_boost,
            "detected_types": list(set(detected_types))
        }
