from typing import Dict, Any
from pydantic import BaseModel
import logging
import re

from app.engine.feature_engine import FeatureEngine
from app.threat_knowledge_base.loader import tkb

logger = logging.getLogger("app")

class ThreatIntelligenceEngine:
    @staticmethod
    def process_payload(payload: str, module: str) -> Dict[str, Any]:
        """
        Processes inputs against the Threat Knowledge Base (TKB) matching rules,
        blacklist domains, dynamic category classification, and severity weights.
        """
        logger.info(f"Threat Intelligence Engine processing payload for: {module}")
        
        # 1. Trigger Feature extraction
        features = FeatureEngine.extract_features(payload, module)
        feature_dict = features.model_dump()
        
        normalized_indicators = []
        rule_weight = 0
        feature_weight = 0
        module_weight = 0
        category = "Unknown"
        confidence = 0.6
        
        if module == "message-shield":
            module_weight = 10
            
            # Evaluate rules from TKB
            matched_rules = tkb.evaluate_rules(feature_dict)
            for rule in matched_rules:
                rule_weight += rule.get("risk_score_boost", 0)
                normalized_indicators.append(rule.get("indicator", ""))
                confidence = max(confidence, rule.get("confidence", 0.6))
                
            # Perform text category classification using TKB keyword sets
            clean_text = feature_dict.get("clean_text", payload.lower())
            words = re.findall(r'\b\w+\b', clean_text.lower())
            
            primary_categories = ["banking", "upi", "investment", "lottery", "crypto", "employment", "telegram", "whatsapp", "phishing", "delivery_scam", "customer_support"]
            best_cat = "Unknown"
            max_matches = 0
            
            # Prioritize content-specific categories
            for cat_name in primary_categories:
                kw_list = tkb.keywords.get(cat_name, [])
                match_count = sum(1 for w in words if w in kw_list)
                if match_count > max_matches:
                    max_matches = match_count
                    best_cat = cat_name
                    
            # Fallback to general trait categories
            if max_matches == 0:
                for cat_name in ["urgency", "financial", "account_verification"]:
                    kw_list = tkb.keywords.get(cat_name, [])
                    match_count = sum(1 for w in words if w in kw_list)
                    if match_count > max_matches:
                        max_matches = match_count
                        best_cat = cat_name
            
            cat_mapping = {
                "urgency": "Phishing",
                "financial": "Lottery Scam",
                "banking": "Banking Scam",
                "upi": "QR Fraud",
                "investment": "Investment Scam",
                "lottery": "Lottery Scam",
                "crypto": "Crypto Scam",
                "employment": "Job Scam",
                "telegram": "Telegram Scam",
                "whatsapp": "Telegram Scam",
                "phishing": "Phishing",
                "account_verification": "Phishing",
                "government": "Banking Scam",
                "delivery_scam": "Phishing",
                "customer_support": "Phishing"
            }
            category = cat_mapping.get(best_cat, "Unknown")
            
            # Rule weight adjusters
            if not matched_rules and max_matches > 0:
                normalized_indicators.append(f"Suspicious {category} keyword triggers matched")
                rule_weight += min(max_matches * 5, 25)
                
            # Check TKB patterns
            matched_patterns = tkb.match_patterns(payload)
            for pat in matched_patterns:
                normalized_indicators.append(f"TKB pattern matched: {pat.replace('_', ' ').title()}")
                feature_weight += 15
                
            # Check suspicious TLDs
            for tld in tkb.blacklist.get("suspicious_tlds", []):
                if f".{tld}" in payload.lower():
                    normalized_indicators.append(f"Suspicious Top Level Domain matched: .{tld}")
                    feature_weight += 10
                    
            # Check blacklist scam domains
            for domain in tkb.blacklist.get("known_scam_domains", []):
                if domain in payload.lower():
                    normalized_indicators.append(f"Known malicious domain target matched: {domain}")
                    rule_weight += 30
                    
            # Check blacklist phrases
            for phrase in tkb.blacklist.get("known_scam_phrases", []):
                if phrase in payload.lower():
                    normalized_indicators.append(f"Scam signature pattern: '{phrase}'")
                    rule_weight += 25
                    
            if not normalized_indicators:
                category = "Unknown"
                normalized_indicators.append("Verified clean or low-indicator text payload")
                
        else:
            # Fallback mappings for other modules (URL, QR, Job, Telegram) to use TKB blacklist checks
            module_weight = 15
            category = "Unknown"
            
            if module == "link-shield":
                category = "Phishing"
                # Check blacklist domains in URL
                for domain in tkb.blacklist.get("known_scam_domains", []):
                    if domain in payload.lower():
                        normalized_indicators.append(f"Blacklisted domain matched: {domain}")
                        rule_weight += 50
                for tld in tkb.blacklist.get("suspicious_tlds", []):
                    if f".{tld}" in payload.lower():
                        normalized_indicators.append(f"Untrusted registry TLD: .{tld}")
                        feature_weight += 15
            elif module == "qr-shield":
                category = "QR Fraud"
                if "upi://" in payload.lower():
                    normalized_indicators.append("UPI payment address redirection detected")
                    rule_weight += 45
            elif module == "job-shield":
                category = "Job Scam"
                if any(w in payload.lower() for w in ["registration fee", "training fee", "deposit"]):
                    normalized_indicators.append("Advance fee job application trap")
                    rule_weight += 55
            elif module == "telegram-shield":
                category = "Telegram Scam"
                if "t.me/" in payload.lower():
                    normalized_indicators.append("Direct channel invite link redirected")
                    rule_weight += 25
                    
            if not normalized_indicators:
                normalized_indicators.append("Clean sandbox heuristic scanning passed")

        return {
            "features": features,
            "category": category,
            "indicators": normalized_indicators,
            "confidence": confidence,
            "weights": {
                "rule_weight": rule_weight,
                "feature_weight": feature_weight,
                "module_weight": module_weight
            }
        }
