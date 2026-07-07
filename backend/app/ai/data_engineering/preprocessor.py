import re
from app.ai.data_engineering.cleaner import DatasetCleaner
from app.ai.data_engineering.normalizer import TextNormalizer
from typing import List

class TextPreprocessor:
    @staticmethod
    def preprocess_text(text: str) -> str:
        """
        Applies sequential text cleansing and normalization steps.
        Lowercase -> Normalize -> Placeholders -> Token clean.
        """
        clean_t = TextNormalizer.normalize_unicode(text)
        clean_t = TextNormalizer.lower_case(clean_t)
        
        # Replace URLs, emails, phone numbers, and currencies
        clean_t = DatasetCleaner.normalize_urls(clean_t)
        clean_t = DatasetCleaner.normalize_emails(clean_t)
        clean_t = DatasetCleaner.normalize_phone_numbers(clean_t)
        clean_t = DatasetCleaner.normalize_currency(clean_t)
        
        # Number normalization
        clean_t = re.sub(r'\b\d+\b', '[NUMBER]', clean_t)
        
        clean_t = DatasetCleaner.trim_whitespace(clean_t)
        return clean_t

    @staticmethod
    def tokenize(text: str) -> List[str]:
        """Tokenize preprocessed text into alphanumeric words."""
        cleaned = TextPreprocessor.preprocess_text(text)
        # Split keeping bracketed placeholder markers
        return [w for w in re.split(r'[^a-zA-Z0-9\[\]\_]', cleaned) if w.strip()]
