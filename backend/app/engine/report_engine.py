from typing import Dict, Any, List
from pydantic import BaseModel
import uuid

from app.threat_knowledge_base.loader import tkb

class ReportEngine:
    @staticmethod
    def generate_report(
        module: str,
        hie_res: Dict[str, Any],
        explanation: str,
        features: BaseModel,
        matched_rules: List[Dict[str, Any]],
        timeline: List[Dict[str, Any]],
        extra_metadata: Dict[str, Any] = None
    ) -> Dict[str, Any]:
        """
        Compiles the final threat assessment report matching the Universal Threat Object schema.
        """
        feature_dict = features.model_dump()
        clean_text = feature_dict.get("clean_text", "")
        
        # Determine matched patterns and signatures
        if hie_res["category"] == "Safe":
            matched_patterns = []
            matched_sigs = []
            matched_keywords = []
            matched_rules_list = []
        else:
            matched_patterns = tkb.match_patterns(clean_text)
            matched_keywords = feature_dict.get("matched_keywords", [])
            matched_rules_list = [r.get("name") for r in matched_rules]
            
            matched_sigs = []
            for domain in tkb.blacklist.get("known_scam_domains", []):
                if domain in clean_text:
                    matched_sigs.append(f"malicious_domain:{domain}")
            for phrase in tkb.blacklist.get("known_scam_phrases", []):
                if phrase in clean_text:
                    matched_sigs.append(f"malicious_phrase:{phrase}")
            for tld in tkb.blacklist.get("suspicious_tlds", []):
                if f".{tld}" in clean_text:
                    matched_sigs.append(f"untrusted_tld:.{tld}")

        # Assemble metadata payload
        metadata = {
            "urls_found": len(feature_dict.get("urls", [])) if "urls" in feature_dict else feature_dict.get("url_count", 0),
            "emails_found": len(feature_dict.get("email_addresses", [])) if "email_addresses" in feature_dict else feature_dict.get("email_count", 0),
            "phone_numbers": len(feature_dict.get("phone_numbers", [])) if "phone_numbers" in feature_dict else feature_dict.get("phone_number_count", 0),
            "features_extracted": feature_dict,
            "engine_node": "HIE Pipeline Core v3.0"
        }
        if extra_metadata:
            metadata.update(extra_metadata)

        return {
            "scan_id": f"CS-SCAN-{uuid.uuid4().hex[:8].upper()}",
            "module": module,
            "category": hie_res["category"],
            "secondary_categories": hie_res["secondary_categories"],
            "risk_score": int(hie_res["risk_score"]),
            "confidence": hie_res["confidence"],
            "severity": hie_res["severity"],
            "threat_level": hie_res.get("threat_level") or (f"{hie_res['severity']} Threat" if hie_res["category"] != "Safe" else "Safe"),
            "matched_rules": matched_rules_list,
            "matched_signatures": matched_sigs,
            "matched_keywords": matched_keywords,
            "matched_patterns": matched_patterns,
            "threat_indicators": hie_res["threat_indicators"],
            "indicators": hie_res["threat_indicators"],
            "recommendations": hie_res["recommendations"],
            "timeline": timeline,
            "metadata": metadata,
            "explanation": explanation
        }
