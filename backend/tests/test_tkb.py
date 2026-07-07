import unittest
from app.threat_knowledge_base.loader import tkb
from app.feature_extractors.message_features import MessageFeatureExtractor
from app.engine.threat_engine import ThreatIntelligenceEngine
from app.engine.risk_engine import RiskEngine

class TestThreatKnowledgeBase(unittest.TestCase):
    def test_tkb_assets_loaded(self):
        self.assertIsNotNone(tkb.keywords)
        self.assertIsNotNone(tkb.patterns)
        self.assertIsNotNone(tkb.rules)
        self.assertIsNotNone(tkb.whitelist)
        self.assertIsNotNone(tkb.blacklist)
        self.assertIsNotNone(tkb.threat_profiles)
        
        # Verify core classification keys are present
        self.assertIn("Investment Scam", tkb.threat_profiles)
        self.assertIn("Job Scam", tkb.threat_profiles)
        self.assertIn("Phishing", tkb.threat_profiles)
        
    def test_pattern_matching(self):
        upi_str = "Send money to payments@okaxis now."
        matched = tkb.match_patterns(upi_str)
        self.assertIn("upi_id", matched)
        
        crypto_str = "My wallet address is 0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
        matched_crypto = tkb.match_patterns(crypto_str)
        self.assertIn("ethereum_wallet", matched_crypto)

    def test_rule_evaluation_job_fee(self):
        mock_features = {
            "contains_telegram": True,
            "contains_employment_fee": True,
            "contains_otp": False,
            "contains_banking": False,
            "contains_urgency": False,
            "contains_investment": False,
            "contains_guaranteed": False,
            "has_urls": False,
            "contains_phishing": False
        }
        matched = tkb.evaluate_rules(mock_features)
        self.assertEqual(len(matched), 1)
        self.assertEqual(matched[0]["name"], "telegram_recruitment_fee")

    def test_message_shield_analysis_banking_scam(self):
        bank_scam_msg = "URGENT ALERT: Your bank account is frozen. Send your OTP code to verify immediately."
        
        # 1. Feature Extraction
        features = MessageFeatureExtractor.extract(bank_scam_msg)
        self.assertTrue(features.contains_banking)
        self.assertTrue(features.contains_urgency)
        self.assertTrue(features.contains_otp)
        
        # 2. Threat Engine
        intel_res = ThreatIntelligenceEngine.process_payload(bank_scam_msg, "message-shield")
        self.assertEqual(intel_res["category"], "Banking Scam")
        self.assertIn("Banking authentication credentials or OTP harvesting scam", intel_res["indicators"])
        
        # 3. Risk Engine
        risk_res = RiskEngine.calculate_risk(intel_res)
        self.assertEqual(risk_res["severity"], "Critical")
        self.assertEqual(risk_res["category"], "Banking Scam")
