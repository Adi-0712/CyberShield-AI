import unittest
import asyncio
from app.services.threat_service import ThreatAnalysisService

class TestThreatCalibration(unittest.TestCase):
    def test_safe_inputs(self):
        async def run():
            res1 = await ThreatAnalysisService.evaluate_threat("Hello Aditya", "message-shield")
            self.assertEqual(res1["category"], "Safe")
            self.assertEqual(res1["risk_score"], 0)
            self.assertEqual(res1["threat_level"], "SAFE")
            self.assertEqual(res1["severity"], "SAFE")

            res2 = await ThreatAnalysisService.evaluate_threat("Meeting tomorrow at 5 PM", "message-shield")
            self.assertEqual(res2["category"], "Safe")
            self.assertEqual(res2["risk_score"], 0)
            self.assertEqual(res2["threat_level"], "SAFE")
            self.assertEqual(res2["severity"], "SAFE")

        asyncio.run(run())

    def test_low_risk_inputs(self):
        async def run():
            msg = "Exclusive Offer Available Today. Click Here"
            res = await ThreatAnalysisService.evaluate_threat(msg, "message-shield")
            self.assertEqual(res["category"], "Phishing")
            self.assertTrue(20 <= res["risk_score"] <= 30)
            self.assertEqual(res["threat_level"], "LOW")

        asyncio.run(run())

    def test_lottery_scam_calibration(self):
        async def run():
            msg = "Congratulations! You won \u20b925,000. Click here to claim your reward."
            res = await ThreatAnalysisService.evaluate_threat(msg, "message-shield")
            self.assertEqual(res["category"], "Lottery Scam")
            self.assertTrue(70 <= res["risk_score"] <= 85)
            self.assertEqual(res["threat_level"], "HIGH")

        asyncio.run(run())

    def test_investment_scam_calibration(self):
        async def run():
            msg = "Join our Telegram VIP Crypto Investment Group. Guaranteed 300% Returns."
            res = await ThreatAnalysisService.evaluate_threat(msg, "message-shield")
            self.assertEqual(res["category"], "Investment Scam")
            self.assertTrue(res["risk_score"] >= 90)
            self.assertEqual(res["threat_level"], "CRITICAL")

        asyncio.run(run())

    def test_fake_job_calibration(self):
        async def run():
            msg = "Pay \u20b9999 Registration Fee Before Joining."
            res = await ThreatAnalysisService.evaluate_threat(msg, "message-shield")
            self.assertEqual(res["category"], "Job Scam")
            self.assertTrue(80 <= res["risk_score"] <= 90)
            self.assertEqual(res["threat_level"], "CRITICAL")

        asyncio.run(run())

    def test_banking_scam_calibration(self):
        async def run():
            msg = "Verify your OTP immediately. Your Bank Account will be blocked."
            res = await ThreatAnalysisService.evaluate_threat(msg, "message-shield")
            self.assertEqual(res["category"], "Banking Scam")
            self.assertTrue(95 <= res["risk_score"] <= 100)
            self.assertEqual(res["threat_level"], "CRITICAL")

        asyncio.run(run())

if __name__ == "__main__":
    unittest.main()
