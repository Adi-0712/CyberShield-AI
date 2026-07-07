import unittest
import os
import tempfile
import shutil
from app.ai.data_engineering.dataset_utility import DatasetManagementUtility

class TestDatasetManagementUtility(unittest.TestCase):
    def setUp(self):
        self.sample_path = os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
            "app", "ai", "datasets", "raw", "sample_scams.json"
        )
        self.utility = DatasetManagementUtility()
        self.temp_dir = tempfile.mkdtemp()

    def tearDown(self):
        shutil.rmtree(self.temp_dir, ignore_errors=True)

    def test_run_pipeline_categories(self):
        # Verify run_pipeline operates correctly on all target modules
        res = self.utility.run_pipeline(
            name="test_message",
            file_path=self.sample_path,
            category="message-shield",
            format_type="json"
        )
        
        self.assertEqual(res["metadata"]["category"], "message-shield")
        self.assertTrue(res["validation_report"]["is_valid"])
        self.assertEqual(res["statistics"]["sample_count"], 8)
        self.assertEqual(len(res["preview_samples"]), 5)

    def test_split_and_export(self):
        self.utility.run_pipeline(
            name="test_export",
            file_path=self.sample_path,
            category="job-shield"
        )
        
        paths = self.utility.split_and_export(
            name="test_export",
            export_dir=self.temp_dir,
            format_type="json",
            train_ratio=0.50,
            val_ratio=0.25,
            test_ratio=0.25
        )
        
        self.assertTrue(os.path.exists(paths["train_path"]))
        self.assertTrue(os.path.exists(paths["val_path"]))
        self.assertTrue(os.path.exists(paths["test_path"]))
        
        # Verify export files exist and are not empty
        self.assertTrue(os.path.getsize(paths["train_path"]) > 10)
