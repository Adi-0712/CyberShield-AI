import unittest
import os
from app.ai.data_engineering.loader import DatasetLoader
from app.ai.data_engineering.validator import DatasetValidator
from app.ai.data_engineering.cleaner import DatasetCleaner
from app.ai.data_engineering.preprocessor import TextPreprocessor
from app.ai.data_engineering.label_mapper import LabelMapper
from app.ai.data_engineering.splitter import DatasetSplitter
from app.ai.data_engineering.statistics import DatasetStatistics
from app.ai.data_engineering.dataset_manager import DatasetManager

class TestDataEngineeringPipeline(unittest.TestCase):
    def setUp(self):
        self.sample_path = os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
            "app", "ai", "datasets", "raw", "sample_scams.json"
        )
        self.manager = DatasetManager()

    def test_manager_pipeline_ingest(self):
        # 1. Ingest
        data = self.manager.load_dataset("scams", self.sample_path, "json")
        self.assertEqual(len(data), 8)
        
        # 2. Validate
        val = self.manager.validate_dataset("scams", required_columns=["text", "label"])
        self.assertTrue(val["is_valid"])
        self.assertEqual(val["total_rows"], 8)
        
        # 3. Clean and Preprocess
        clean_data = self.manager.clean_and_preprocess("scams", text_col="text", required_columns=["text"])
        self.assertEqual(len(clean_data), 8)
        
        # Check text replacements (URL placeholder replacement check)
        lottery_row = next(r for r in clean_data if "won a" in r["text"])
        self.assertIn("[URL]", lottery_row["text"])
        self.assertNotIn("win-prize.net", lottery_row["text"])

        # 4. Map Labels
        mapper = LabelMapper()
        mapped_data = mapper.map_dataset(clean_data)
        self.assertEqual(mapped_data[0]["label"], "SAFE")
        self.assertEqual(mapped_data[1]["label"], "INVESTMENT_SCAM")
        self.assertEqual(mapped_data[3]["label"], "BANKING_SCAM")
        self.assertEqual(mapped_data[5]["label"], "FAKE_JOB")

    def test_splitter_ratios(self):
        dummy_data = [{"id": i, "text": f"text {i}", "label": "SAFE"} for i in range(100)]
        train, val, test = DatasetSplitter.split_dataset(dummy_data, 0.70, 0.15, 0.15)
        self.assertEqual(len(train), 70)
        self.assertEqual(len(val), 15)
        self.assertEqual(len(test), 15)

    def test_statistics_evaluation(self):
        dummy_data = [
            {"text": "Normal text", "label": "SAFE"},
            {"text": "Normal text", "label": "SAFE"},
            {"text": "Call me at +1 234 567 8901", "label": "SAFE"},
            {"text": "Visit http://phish.net to win!", "label": "PHISHING"}
        ]
        stats = DatasetStatistics.compute_statistics(dummy_data)
        self.assertEqual(stats["sample_count"], 4)
        self.assertEqual(stats["duplicate_count"], 1)
        self.assertEqual(stats["url_count"], 1)
        self.assertEqual(stats["phone_count"], 1)
        self.assertEqual(stats["class_distribution"]["SAFE"], 3)
