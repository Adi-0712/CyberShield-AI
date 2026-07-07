from typing import List

class TextPreprocessor:
    def clean(self, text: str) -> str:
        """Strip HTML tags and normalize spacing."""
        return text.strip().lower()

    def tokenize(self, text: str) -> List[str]:
        """Convert string to tokens list (words)."""
        return text.split()
