import unittest
import json
import os
from app.ai.interfaces.model_interface import AIModel
from app.ai.registry.model_registry import model_registry
from app.ai.preprocessing.text_preprocessor import TextPreprocessor
from app.ai.pipelines.message_pipeline import MessagePipeline
from app.ai.evaluation.metrics import ModelEvaluator

class MockScamModel(AIModel):
    def initialize(self) -> None:
        self.initialized = True
    def preprocess(self, data: str) -> str:
        return data.lower()
    def predict(self, preprocessed_data: str) -> float:
        return 0.85 if "win" in preprocessed_data else 0.05
    def postprocess(self, prediction: float) -> dict:
        return {"scam_prob": prediction}
    def evaluate(self, test_data: list) -> dict:
        return {"accuracy": 1.0}
    def metadata(self) -> dict:
        return {"name": "MockScam"}

class TestAIInfrastructure(unittest.TestCase):
    def test_model_registry(self):
        model_registry.register_model("mock_scam", MockScamModel)
        self.assertIn("mock_scam", model_registry.list_models())
        
        model = model_registry.get_model("mock_scam")
        self.assertIsNotNone(model)
        self.assertEqual(model.metadata()["name"], "MockScam")
        
        prep = model.preprocess("Win a free lottery drawing prize!")
        pred = model.predict(prep)
        post = model.postprocess(pred)
        self.assertEqual(post["scam_prob"], 0.85)

    def test_text_preprocessor(self):
        prep = TextPreprocessor()
        cleaned = prep.clean("  HELLO WORLD  ")
        self.assertEqual(cleaned, "hello world")
        self.assertEqual(prep.tokenize(cleaned), ["hello", "world"])

    def test_message_pipeline(self):
        pipe = MessagePipeline()
        report = pipe.run("Congratulations! You won a gift card.")
        self.assertEqual(report["risk_score"], 15.0)
        self.assertEqual(report["pipeline_node"], "Message NLP v1")

    def test_evaluator_metrics(self):
        y_true = [1, 1, 0, 0]
        y_pred = [1, 0, 0, 0]
        
        acc = ModelEvaluator.calculate_accuracy(y_true, y_pred)
        self.assertEqual(acc, 0.75)
        
        cm = ModelEvaluator.generate_confusion_matrix(y_true, y_pred)
        self.assertEqual(cm["TP"], 1)
        self.assertEqual(cm["FN"], 1)
        self.assertEqual(cm["TN"], 2)

    def test_configs_load(self):
        config_path = os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
            "app", "ai", "models", "model_configs.json"
        )
        self.assertTrue(os.path.exists(config_path))
        with open(config_path, "r") as f:
            data = json.load(f)
        self.assertIn("message_shield", data)
        self.assertEqual(data["message_shield"]["framework"], "PyTorch / Transformers")
