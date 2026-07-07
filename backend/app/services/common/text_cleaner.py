import re
import unicodedata

def normalize_text(text: str) -> str:
    """Normalize unicode encoding format and spacing."""
    if not text:
        return ""
    # Standardize unicode forms
    cleaned = unicodedata.normalize("NFKC", text)
    return cleaned.strip()

def remove_extra_spaces(text: str) -> str:
    """Replace multiple space or tab sequences with single space."""
    if not text:
        return ""
    return re.sub(r'\s+', ' ', text).strip()

def lowercase_text(text: str) -> str:
    """Convert characters to lowercase."""
    if not text:
        return ""
    return text.lower()

def remove_duplicate_punctuation(text: str) -> str:
    """Remove repeating sequential punctuation like '!!!' or '...'."""
    if not text:
        return ""
    # Reduce duplicate punctuation tags to single characters
    return re.sub(r'([.!?,-])\1+', r'\1', text)

def remove_control_characters(text: str) -> str:
    """Remove unicode control characters (C0 and C1 control blocks)."""
    if not text:
        return ""
    return "".join(ch for ch in text if unicodedata.category(ch)[0] != "C")

def remove_zero_width_characters(text: str) -> str:
    """Remove invisible zero-width unicode characters."""
    if not text:
        return ""
    zw_pattern = re.compile(r'[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]')
    return zw_pattern.sub('', text)

def clean_unicode(text: str) -> str:
    """Combines all filters to produce clean standard text."""
    if not text:
        return ""
    t = normalize_text(text)
    t = remove_zero_width_characters(t)
    t = remove_control_characters(t)
    t = remove_extra_spaces(t)
    return t
