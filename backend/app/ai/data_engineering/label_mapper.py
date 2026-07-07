from typing import Dict, Any, List

class LabelMapper:
    # Default label mapping mappings
    DEFAULT_MAPPINGS = {
        "safe": "SAFE",
        "clean": "SAFE",
        "phish": "PHISHING",
        "phishing": "PHISHING",
        "credentials_harvesting": "PHISHING",
        "investment": "INVESTMENT_SCAM",
        "investment_scam": "INVESTMENT_SCAM",
        "double_money": "INVESTMENT_SCAM",
        "lottery": "LOTTERY_SCAM",
        "lottery_scam": "LOTTERY_SCAM",
        "winner": "LOTTERY_SCAM",
        "job": "FAKE_JOB",
        "fake_job": "FAKE_JOB",
        "telegram": "TELEGRAM_SCAM",
        "qr": "QR_FRAUD",
        "qr_fraud": "QR_FRAUD",
        "crypto": "CRYPTO_SCAM",
        "bitcoin": "CRYPTO_SCAM",
        "bank": "BANKING_SCAM",
        "banking_scam": "BANKING_SCAM",
        "romance": "ROMANCE_SCAM",
        "love": "ROMANCE_SCAM"
    }

    def __init__(self, custom_mappings: Dict[str, str] = None):
        self.mappings = self.DEFAULT_MAPPINGS.copy()
        if custom_mappings:
            self.mappings.update({k.lower(): v.upper() for k, v in custom_mappings.items()})

    def map_label(self, raw_label: str) -> str:
        """Maps a raw label string to the standard 11 classification categories."""
        if not raw_label:
            return "UNKNOWN"
        cleaned_label = str(raw_label).strip().lower()
        
        # Check direct mapping
        if cleaned_label in self.mappings:
            return self.mappings[cleaned_label]
            
        # Check partial matching
        for k, v in self.mappings.items():
            if k in cleaned_label or cleaned_label in k:
                return v
                
        return "UNKNOWN"

    def map_dataset(self, data: List[Dict[str, Any]], label_column: str = "label") -> List[Dict[str, Any]]:
        """Maps the label column across all rows in a dataset list."""
        mapped_data = []
        for row in data:
            new_row = row.copy()
            raw_label = row.get(label_column, "UNKNOWN")
            new_row[label_column] = self.map_label(raw_label)
            mapped_data.append(new_row)
        return mapped_data
