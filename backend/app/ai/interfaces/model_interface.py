from abc import ABC, abstractmethod
from typing import Any, Dict

class AIModel(ABC):
    @abstractmethod
    def initialize(self) -> None:
        """Initialize the model (e.g., load weights from disk)."""
        pass

    @abstractmethod
    def preprocess(self, data: Any) -> Any:
        """Preprocess raw input data into features tensor/vector."""
        pass

    @abstractmethod
    def predict(self, preprocessed_data: Any) -> Any:
        """Generate raw prediction scores/probabilities."""
        pass

    @abstractmethod
    def postprocess(self, prediction: Any) -> Dict[str, Any]:
        """Convert raw prediction scores to structured dictionaries."""
        pass

    @abstractmethod
    def evaluate(self, test_data: Any) -> Dict[str, float]:
        """Evaluate model performance metrics (Accuracy, F1, etc.)."""
        pass

    @abstractmethod
    def metadata(self) -> Dict[str, Any]:
        """
        Return model metadata dictionary:
        - Model Name, Version, Framework, Task, Input Type, Output Type,
          Training Dataset, Evaluation Metrics, Last Updated.
        """
        pass
