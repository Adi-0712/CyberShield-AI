from typing import List, Dict, Any
import re
from app.threat_knowledge_base.loader import tkb

class DecisionEngine:
    @staticmethod
    def classify_categories(payload: str, correlation_res: Dict[str, Any]) -> Dict[str, Any]:
        """
        Calculates category matching scores across all threat profiles using TKB
        rules and correlation results. Determines primary and secondary categories.
        """
        clean_payload = payload.lower()
        words = re.findall(r'\b\w+\b', clean_payload)
        
        category_weights = {cat: 0 for cat in tkb.threat_profiles.keys()}
        
        # 1. Map keyword match counts to weights
        for cat_name, kw_list in tkb.keywords.items():
            match_count = sum(1 for w in words if w in kw_list)
            # Map keyword category names to profile types
            profile_name = "Unknown"
            if cat_name in ["investment"]: profile_name = "Investment Scam"
            elif cat_name in ["lottery", "financial"]: profile_name = "Lottery Scam"
            elif cat_name in ["employment"]: profile_name = "Job Scam"
            elif cat_name in ["telegram", "whatsapp"]: profile_name = "Telegram Scam"
            elif cat_name in ["phishing", "urgency", "account_verification", "delivery_scam", "customer_support"]: profile_name = "Phishing"
            elif cat_name in ["banking", "government"]: profile_name = "Banking Scam"
            elif cat_name in ["crypto"]: profile_name = "Crypto Scam"
            elif cat_name in ["upi", "qr"]: profile_name = "QR Fraud"
            
            if profile_name in category_weights:
                category_weights[profile_name] += match_count * 2
                
        # 2. Map correlation findings to weights
        for det_type in correlation_res.get("detected_types", []):
            profile_name = det_type
            if det_type == "Fake Job":
                profile_name = "Job Scam"
            if profile_name in category_weights:
                category_weights[profile_name] += 15
                
        # Remove Unknown from primary selection if other indicators match
        category_weights["Unknown"] = 0
        if not any(category_weights.values()):
            category_weights["Unknown"] = 1
            
        # Get sorted list of categories by score
        sorted_cats = sorted(category_weights.items(), key=lambda item: item[1], reverse=True)
        primary_cat = sorted_cats[0][0]
        primary_val = sorted_cats[0][1]
        
        secondary_categories = []
        # If confidence/weight is close (within 15% or difference <= 4), include as secondary matches
        for cat_name, val in sorted_cats[1:]:
            if val > 0 and (primary_val - val <= 4 or val >= primary_val * 0.85) and cat_name != "Unknown":
                secondary_categories.append(cat_name)
                
        return {
            "category": primary_cat,
            "secondary_categories": secondary_categories
        }
