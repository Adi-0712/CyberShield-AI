import unittest
from app.engine.correlation_engine import CorrelationEngine
from app.engine.decision_engine import DecisionEngine
from app.engine.confidence_engine import ConfidenceEngine
from app.engine.severity_engine import SeverityEngine
from app.engine.recommendation_engine import RecommendationEngine
from app.engine.hybrid_engine import HybridIntelligenceEngine
from app.feature_extractors.message_features import MessageFeatureExtractor

class TestHybridIntelligenceEngine(unittest.TestCase):
    def test_correlation_banking_scam(self):
        mock_features = {
            "contains_otp": True,
            "contains_banking": True,
            "contains_urgency": True
        }
        res = CorrelationEngine.correlate_indicators(mock_features)
        self.assertIn("Banking Scam", res["detected_types"])
        self.assertEqual(res["rule_boost"], 45)

    def test_decision_primary_secondary(self):
        # Supply a higher count of crypto terms to verify secondary category classification
        payload = "Earn guaranteed returns today! Passive income from Bitcoin signals. Send crypto wallet btc eth solana tokens."
        correlation_mock = {"detected_types": ["Investment Scam"]}
        
        dec = DecisionEngine.classify_categories(payload, correlation_mock)
        self.assertEqual(dec["category"], "Investment Scam")
        self.assertIn("Crypto Scam", dec["secondary_categories"])

    def test_confidence_calculations(self):
        matched_rules = [{"name": "rule1"}, {"name": "rule2"}]
        features = {"field1": "val1", "field2": True, "field3": 0}
        patterns = ["indicator1"]
        
        conf = ConfidenceEngine.calculate_confidence(matched_rules, features, patterns)
        self.assertTrue(0.0 <= conf <= 1.0)
        self.assertTrue(conf > 0.1)

    def test_severity_mapping(self):
        self.assertEqual(SeverityEngine.map_severity(10), "SAFE")
        self.assertEqual(SeverityEngine.map_severity(35), "LOW")
        self.assertEqual(SeverityEngine.map_severity(55), "MEDIUM")
        self.assertEqual(SeverityEngine.map_severity(75), "HIGH")
        self.assertEqual(SeverityEngine.map_severity(90), "CRITICAL")

    def test_recommendation_fake_job(self):
        recs = RecommendationEngine.get_recommendations("Job Scam", "HIGH")
        # Assert against the dynamic recommendations loaded from threat_profiles.json
        self.assertIn("Never pay money to get a job. Reputable employers cover all training and onboarding costs.", recs)

    def test_hybrid_engine_evaluation(self):
        payload = "Double your money instantly on Telegram!"
        features = MessageFeatureExtractor.extract(payload)
        
        hie = HybridIntelligenceEngine.evaluate_hybrid(
            payload=payload,
            module="message-shield",
            features=features,
            matched_rules=[{"name": "telegram_recruitment_fee", "risk_score_boost": 35}],
            rule_weight=35,
            feature_weight=15,
            module_weight=10
        )
        self.assertEqual(hie["category"], "Telegram Scam")
        self.assertTrue(hie["risk_score"] > 30)
