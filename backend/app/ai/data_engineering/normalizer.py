import unicodedata

class TextNormalizer:
    @staticmethod
    def normalize_unicode(text: str) -> str:
        """Standardizes non-standard unicode representation layers."""
        return unicodedata.normalize("NFKC", text)

    @staticmethod
    def lower_case(text: str) -> str:
        """Standardizes text casing."""
        return text.lower()

    @staticmethod
    def strip_accents(text: str) -> str:
        """Strips accents and diacritics from text strings."""
        normalized = unicodedata.normalize("NFD", text)
        return "".join([c for c in normalized if not unicodedata.combining(c)])
