import os
import json
import datetime
from typing import List, Dict, Any, Tuple

from app.ai.data_engineering.loader import DatasetLoader
from app.ai.data_engineering.validator import DatasetValidator
from app.ai.data_engineering.cleaner import DatasetCleaner
from app.ai.data_engineering.preprocessor import TextPreprocessor
from app.ai.data_engineering.label_mapper import LabelMapper
from app.ai.data_engineering.splitter import DatasetSplitter
from app.ai.data_engineering.statistics import DatasetStatistics
from app.ai.data_engineering.exporter import DatasetExporter

class DatasetManager:
    def __init__(self):
        self.datasets: Dict[str, List[Dict[str, Any]]] = {}
        self.metadata_registry: Dict[str, Dict[str, Any]] = {}

    def register_dataset(self, name: str, data: List[Dict[str, Any]], version: str = "1.0.0", source: str = "local") -> None:
        """Registers a loaded dataset in memory and builds metadata properties."""
        self.datasets[name] = data
        self.metadata_registry[name] = {
            "dataset_name": name,
            "version": version,
            "source": source,
            "import_date": datetime.datetime.utcnow().isoformat(),
            "number_of_samples": len(data),
            "class_count": len(set(row.get("label") for row in data if "label" in row)),
            "supported_modules": ["message-shield", "link-shield", "qr-shield", "job-shield", "telegram-shield"]
        }

    def load_dataset(self, name: str, file_path: str, format_type: str = "json") -> List[Dict[str, Any]]:
        """Loads data using DatasetLoader and registers it."""
        data = []
        if format_type == "json":
            data = DatasetLoader.load_json(file_path)
        elif format_type == "csv":
            data = DatasetLoader.load_csv(file_path)
        elif format_type == "directory":
            data = DatasetLoader.load_directory(file_path)
            
        self.register_dataset(name, data, source=file_path)
        return data

    def validate_dataset(self, name: str, required_columns: List[str]) -> Dict[str, Any]:
        """Validates the registered dataset using DatasetValidator."""
        if name not in self.datasets:
            raise ValueError(f"Dataset '{name}' is not registered.")
        data = self.datasets[name]
        valid_labels = set(LabelMapper.DEFAULT_MAPPINGS.keys()).union(set(LabelMapper.DEFAULT_MAPPINGS.values()))
        return DatasetValidator.validate_dataset(data, required_columns, valid_labels)

    def clean_and_preprocess(self, name: str, text_col: str = "text", required_columns: List[str] = None) -> List[Dict[str, Any]]:
        """Cleans duplicate entries, normalizes text columns, and cleans punctuation."""
        if name not in self.datasets:
            raise ValueError(f"Dataset '{name}' is not registered.")
        data = self.datasets[name]
        
        # 1. Clean duplicates
        clean_data = DatasetCleaner.remove_duplicates(data)
        if required_columns:
            clean_data = DatasetCleaner.remove_invalid_rows(clean_data, required_columns)
            
        # 2. Preprocess text column
        for row in clean_data:
            if text_col in row and row[text_col]:
                row[text_col] = TextPreprocessor.preprocess_text(str(row[text_col]))
                
        # Update registry metadata
        self.datasets[name] = clean_data
        self.metadata_registry[name]["number_of_samples"] = len(clean_data)
        return clean_data

    def merge_datasets(self, target_name: str, names_to_merge: List[str]) -> List[Dict[str, Any]]:
        """Combines multiple datasets into one registered dataset."""
        merged = []
        for name in names_to_merge:
            if name in self.datasets:
                merged.extend(self.datasets[name])
        self.register_dataset(target_name, merged, source=f"merged:{'+'.join(names_to_merge)}")
        return merged

    def split_dataset(
        self, name: str, train_ratio: float = 0.70, val_ratio: float = 0.15, test_ratio: float = 0.15
    ) -> Tuple[List, List, List]:
        """Splits the registered dataset using DatasetSplitter."""
        if name not in self.datasets:
            raise ValueError(f"Dataset '{name}' is not registered.")
        data = self.datasets[name]
        return DatasetSplitter.split_dataset(data, train_ratio, val_ratio, test_ratio)

    def export_dataset(self, name: str, file_path: str, format_type: str = "json") -> bool:
        """Exports the registered dataset and writes catalog metadata metadata file."""
        if name not in self.datasets:
            raise ValueError(f"Dataset '{name}' is not registered.")
        data = self.datasets[name]
        
        # Export metadata first
        meta_path = os.path.splitext(file_path)[0] + "_metadata.json"
        try:
            with open(meta_path, "w", encoding="utf-8") as f:
                json.dump(self.metadata_registry[name], f, indent=2)
        except Exception:
            pass
            
        if format_type == "json":
            return DatasetExporter.export_json(data, file_path)
        elif format_type == "csv":
            return DatasetExporter.export_csv(data, file_path)
        return False
