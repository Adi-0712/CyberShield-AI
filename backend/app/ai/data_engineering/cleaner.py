import re
import unicodedata
from typing import List, Dict, Any

class DatasetCleaner:
    @staticmethod
    def trim_whitespace(text: str) -> str:
        """Removes double spacing and strips ends."""
        return re.sub(r'\s+', ' ', text).strip()

    @staticmethod
    def normalize_unicode(text: str) -> str:
        """Standardizes unicode characters."""
        return unicodedata.normalize("NFKC", text)

    @staticmethod
    def normalize_urls(text: str) -> str:
        """Normalizes URLs to standard indicators."""
        url_pattern = re.compile(
            r'https?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\(\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+'
        )
        return url_pattern.sub("[URL]", text)

    @staticmethod
    def normalize_phone_numbers(text: str) -> str:
        """Normalizes phone numbers to standard indicators."""
        phone_pattern = re.compile(r'\+?\d{1,4}[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}')
        return phone_pattern.sub("[PHONE]", text)

    @staticmethod
    def normalize_emails(text: str) -> str:
        """Normalizes email addresses to standard indicators."""
        email_pattern = re.compile(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+')
        return email_pattern.sub("[EMAIL]", text)

    @staticmethod
    def normalize_currency(text: str) -> str:
        """Normalizes currency symbols to standard indicators."""
        return re.sub(r'[\$\£\€\¥\₹]', '[CURRENCY]', text)

    @staticmethod
    def clean_text(text: str) -> str:
        """Runs all cleaning filters sequentially on a string."""
        t = DatasetCleaner.normalize_unicode(text)
        t = DatasetCleaner.normalize_urls(t)
        t = DatasetCleaner.normalize_emails(t)
        t = DatasetCleaner.normalize_phone_numbers(t)
        t = DatasetCleaner.normalize_currency(t)
        t = DatasetCleaner.trim_whitespace(t)
        return t

    @staticmethod
    def remove_duplicates(data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Filters out duplicate dictionary entries from a list."""
        seen = set()
        clean_list = []
        for row in data:
            serialized = str(sorted(row.items()))
            if serialized not in seen:
                seen.add(serialized)
                clean_list.append(row)
        return clean_list

    @staticmethod
    def remove_invalid_rows(data: List[Dict[str, Any]], required_columns: List[str]) -> List[Dict[str, Any]]:
        """Filters out rows missing mandatory required columns."""
        valid_list = []
        for row in data:
            if not isinstance(row, dict) or not row:
                continue
            is_valid = True
            for col in required_columns:
                if col not in row or row[col] is None or str(row[col]).strip() == "":
                    is_valid = False
                    break
            if is_valid:
                valid_list.append(row)
        return valid_list
