import os
import sys
import json
import argparse
from typing import List, Dict, Any, Tuple

# Inject backend source roots to avoid path import warnings
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from app.ai.data_engineering.dataset_manager import DatasetManager
from app.ai.data_engineering.statistics import DatasetStatistics

SUPPORTED_CATEGORIES = {
    "message-shield", "link-shield", "job-shield", "telegram-shield", "qr-shield"
}

class DatasetManagementUtility:
    def __init__(self):
        self.manager = DatasetManager()

    def run_pipeline(
        self, 
        name: str, 
        file_path: str, 
        category: str,
        format_type: str = "json",
        text_column: str = "text",
        label_column: str = "label",
        required_columns: List[str] = None
    ) -> Dict[str, Any]:
        """
        Runs loading, validation, sanitization, and metrics calculations pipelines.
        Supports: Message Shield, Link Shield, Job Shield, Telegram Shield, QR Shield.
        """
        if category not in SUPPORTED_CATEGORIES:
            raise ValueError(f"Category '{category}' is unsupported. Choose from {SUPPORTED_CATEGORIES}")
            
        if required_columns is None:
            required_columns = [text_column, label_column]

        data = self.manager.load_dataset(name, file_path, format_type)
        
        # Add category identifier
        self.manager.metadata_registry[name]["category"] = category
        
        validation_report = self.manager.validate_dataset(name, required_columns)
        
        # Sanitizes duplicates and cleans whitespace
        cleaned_data = self.manager.clean_and_preprocess(name, text_column, required_columns)
        
        stats = DatasetStatistics.compute_statistics(cleaned_data, text_column, label_column)
        
        return {
            "metadata": self.manager.metadata_registry[name],
            "validation_report": validation_report,
            "statistics": stats,
            "preview_samples": cleaned_data[:5]
        }

    def split_and_export(
        self,
        name: str,
        export_dir: str,
        format_type: str = "json",
        train_ratio: float = 0.70,
        val_ratio: float = 0.15,
        test_ratio: float = 0.15
    ) -> Dict[str, str]:
        """
        Partitions the registered dataset and exports cleaned partitions to CSV or JSON formats.
        """
        train, val, test = self.manager.split_dataset(name, train_ratio, val_ratio, test_ratio)
        
        os.makedirs(export_dir, exist_ok=True)
        
        train_path = os.path.join(export_dir, f"{name}_train.{format_type}")
        val_path = os.path.join(export_dir, f"{name}_val.{format_type}")
        test_path = os.path.join(export_dir, f"{name}_test.{format_type}")
        
        # Exporter operations
        self.manager.register_dataset(f"{name}_train", train)
        self.manager.export_dataset(f"{name}_train", train_path, format_type)
        
        self.manager.register_dataset(f"{name}_val", val)
        self.manager.export_dataset(f"{name}_val", val_path, format_type)
        
        self.manager.register_dataset(f"{name}_test", test)
        self.manager.export_dataset(f"{name}_test", test_path, format_type)
        
        return {
            "train_path": train_path,
            "val_path": val_path,
            "test_path": test_path
        }

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="CyberShield AI Dataset Management Utility CLI")
    subparsers = parser.add_subparsers(dest="command", help="Sub-commands")

    # Command: run
    run_parser = subparsers.add_parser("run", help="Loads, validates, cleans, and aggregates statistics")
    run_parser.add_argument("--name", required=True, help="Identifier name for dataset")
    run_parser.add_argument("--file", required=True, help="Path to input dataset file")
    run_parser.add_argument("--category", required=True, choices=list(SUPPORTED_CATEGORIES), help="Category module mapping")
    run_parser.add_argument("--format", default="json", choices=["json", "csv"], help="Format mapping type")
    run_parser.add_argument("--text-col", default="text", help="Text column identifier")
    run_parser.add_argument("--label-col", default="label", help="Label column identifier")

    # Command: split
    split_parser = subparsers.add_parser("split", help="Partitions and exports files")
    split_parser.add_argument("--name", required=True, help="Dataset registered name")
    split_parser.add_argument("--file", required=True, help="Path to input dataset file")
    split_parser.add_argument("--category", required=True, choices=list(SUPPORTED_CATEGORIES), help="Category module mapping")
    split_parser.add_argument("--export-dir", required=True, help="Target directory for partition splits")
    split_parser.add_argument("--format", default="json", choices=["json", "csv"], help="Export file format type")
    split_parser.add_argument("--train", type=float, default=0.70, help="Train ratio")
    split_parser.add_argument("--val", type=float, default=0.15, help="Validation ratio")
    split_parser.add_argument("--test", type=float, default=0.15, help="Test ratio")

    args = parser.parse_args()

    utility = DatasetManagementUtility()

    if args.command == "run":
        res = utility.run_pipeline(
            name=args.name,
            file_path=args.file,
            category=args.category,
            format_type=args.format,
            text_column=args.text_col,
            label_column=args.label_col
        )
        print("\n=== DATASET METADATA ===")
        print(json.dumps(res["metadata"], indent=2))
        
        print("\n=== VALIDATION REPORT ===")
        print(json.dumps(res["validation_report"], indent=2))
        
        print("\n=== STATISTICS REPORT ===")
        print(json.dumps(res["statistics"], indent=2))
        
        print("\n=== SAMPLE PREVIEW ===")
        for idx, s in enumerate(res["preview_samples"]):
            print(f"{idx+1}. Label: {s.get(args.label_col)} | Text: {str(s.get(args.text_col))[:60]}...")
            
    elif args.command == "split":
        utility.run_pipeline(
            name=args.name,
            file_path=args.file,
            category=args.category,
            format_type=args.format
        )
        paths = utility.split_and_export(
            name=args.name,
            export_dir=args.export_dir,
            format_type=args.format,
            train_ratio=args.train,
            val_ratio=args.val,
            test_ratio=args.test
        )
        print("\n=== SPLIT EXPORT COMPLETE ===")
        print(json.dumps(paths, indent=2))
    else:
        parser.print_help()
