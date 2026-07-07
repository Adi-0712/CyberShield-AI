from typing import List, Dict, Any

class ConfidenceEngine:
    @staticmethod
    def calculate_confidence(
        matched_rules: List[Any], 
        features_dict: Dict[str, Any], 
        matched_patterns: List[str]
    ) -> float:
        """
        Calculates threat assessment confidence percentages (0-100) dynamically.
        Aggregates rule strength, features coverage, and signatures match densities.
        """
        # Base confidence
        confidence_score = 10.0
        
        # 1. Rule Match Strength (max 40)
        rule_strength = len(matched_rules) * 20.0
        confidence_score += min(rule_strength, 40.0)
        
        # 2. Feature Coverage (max 30)
        # Count non-zero/non-empty properties in features dictionary
        total_fields = len(features_dict)
        populated_fields = 0
        for val in features_dict.values():
            if val and val != 0 and val != 0.0 and val != "" and val is not False:
                populated_fields += 1
                
        coverage_ratio = (populated_fields / total_fields) if total_fields > 0 else 0.0
        confidence_score += min(coverage_ratio * 30.0, 30.0)
        
        # 3. Threat Signature Matches (max 30)
        signature_strength = len(matched_patterns) * 15.0
        confidence_score += min(signature_strength, 30.0)
        
        # Clamping output to float format representing probability percentage
        final_score = min(max(confidence_score, 0.0), 100.0)
        return round(final_score / 100.0, 2)
