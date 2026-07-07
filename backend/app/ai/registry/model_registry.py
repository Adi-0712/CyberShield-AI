from typing import Dict, List, Any
import logging

from app.ai.interfaces.model_interface import AIModel

logger = logging.getLogger("app")

class ModelRegistry:
    def __init__(self):
        self._model_classes: Dict[str, type] = {}
        self._active_models: Dict[str, AIModel] = {}

    def register_model(self, name: str, model_class: type) -> None:
        """Register a model class in the registry mapping."""
        self._model_classes[name] = model_class
        logger.info(f"ModelRegistry: Registered model class for '{name}'")

    def load_model(self, name: str) -> bool:
        """Instantiate and load model weights (mock placeholder)."""
        if name not in self._model_classes:
            logger.error(f"ModelRegistry: Class for model '{name}' is not registered.")
            return False
        
        # Instantiate class
        model_instance = self._model_classes[name]()
        # Call mock initialize
        model_instance.initialize()
        self._active_models[name] = model_instance
        logger.info(f"ModelRegistry: Loaded model instance for '{name}'")
        return True

    def unload_model(self, name: str) -> bool:
        """Unload active model from memory."""
        if name in self._active_models:
            del self._active_models[name]
            logger.info(f"ModelRegistry: Unloaded active model '{name}' from memory.")
            return True
        return False

    def get_model(self, name: str) -> AIModel:
        """Retrieve the loaded active model instance."""
        if name not in self._active_models:
            # Auto-load if registered
            if name in self._model_classes:
                self.load_model(name)
            else:
                raise ValueError(f"Model '{name}' is not registered or active.")
        return self._active_models[name]

    def list_models(self) -> List[str]:
        """List all registered model class names."""
        return list(self._model_classes.keys())

# Global single instance registry
model_registry = ModelRegistry()
