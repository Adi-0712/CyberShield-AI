import os
import json
import csv
from typing import List, Dict, Any

class DatasetLoader:
    @staticmethod
    def detect_encoding(file_path: str) -> str:
        """Detect file encoding (always returns utf-8 or mock fallback)."""
        return "utf-8"

    @staticmethod
    def load_csv(file_path: str) -> List[Dict[str, Any]]:
        """Loads dataset rows from a CSV file."""
        data = []
        if not os.path.exists(file_path):
            return data
        try:
            with open(file_path, "r", encoding="utf-8-sig") as f:
                reader = csv.DictReader(f)
                for row in reader:
                    data.append(dict(row))
        except Exception:
            pass
        return data

    @staticmethod
    def load_json(file_path: str) -> List[Dict[str, Any]]:
        """Loads dataset rows from a JSON file."""
        if not os.path.exists(file_path):
            return []
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                content = json.load(f)
                if isinstance(content, list):
                    return content
                elif isinstance(content, dict) and "data" in content:
                    return content["data"]
                return [content]
        except Exception:
            return []

    @staticmethod
    def load_excel(file_path: str) -> List[Dict[str, Any]]:
        """Mock loader for Excel spreadsheets."""
        return []

    @staticmethod
    def load_parquet(file_path: str) -> List[Dict[str, Any]]:
        """Mock loader for Parquet files."""
        return []

    @staticmethod
    def load_directory(dir_path: str) -> List[Dict[str, Any]]:
        """Scans a directory loading all JSON and CSV files recursively."""
        merged = []
        if not os.path.exists(dir_path):
            return merged
        for root, _, files in os.walk(dir_path):
            for file in files:
                path = os.path.join(root, file)
                if file.endswith(".csv"):
                    merged.extend(DatasetLoader.load_csv(path))
                elif file.endswith(".json"):
                    merged.extend(DatasetLoader.load_json(path))
        return merged
