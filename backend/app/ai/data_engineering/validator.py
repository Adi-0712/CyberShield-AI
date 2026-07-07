from typing import List, Dict, Any, Set

class DatasetValidator:
    @staticmethod
    def validate_dataset(
        data: List[Dict[str, Any]], 
        required_columns: List[str],
        valid_labels: Set[str]
    ) -> Dict[str, Any]:
        """
        Validates raw dataset rows for duplicate ids, empty values, 
        unsupported labels, and column integrity.
        """
        report = {
            "total_rows": len(data),
            "missing_values_count": 0,
            "duplicate_rows_count": 0,
            "corrupted_records_count": 0,
            "invalid_labels_count": 0,
            "unsupported_columns_count": 0,
            "is_valid": True,
            "details": []
        }
        
        seen_rows = set()
        
        for idx, row in enumerate(data):
            if not isinstance(row, dict) or not row:
                report["corrupted_records_count"] += 1
                continue
                
            # Check missing required columns
            missing_cols = [col for col in required_columns if col not in row or row[col] is None or str(row[col]).strip() == ""]
            if missing_cols:
                report["missing_values_count"] += len(missing_cols)
                
            # Check duplicate records
            row_serialized = str(sorted(row.items()))
            if row_serialized in seen_rows:
                report["duplicate_rows_count"] += 1
            else:
                seen_rows.add(row_serialized)
                
            # Validate label
            label_val = row.get("label")
            if label_val and label_val not in valid_labels:
                report["invalid_labels_count"] += 1
                
        # Reject validity if thresholds are exceeded
        if (report["corrupted_records_count"] > 0 or 
            report["missing_values_count"] > (len(data) * 0.1) or
            report["invalid_labels_count"] > 0):
            report["is_valid"] = False
            
        return report
