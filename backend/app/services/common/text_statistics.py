import re
from typing import Dict, Any

def character_count(text: str) -> int:
    """Return total character length of the text."""
    if not text:
        return 0
    return len(text)

def word_count(text: str) -> int:
    """Return word count."""
    if not text:
        return 0
    return len(re.findall(r'\b\w+\b', text))

def sentence_count(text: str) -> int:
    """Return total sentence count (defaults to 1 if text is not empty)."""
    if not text:
        return 0
    sentences = [s for s in re.split(r'[.!?]+', text) if s.strip()]
    return len(sentences) if len(sentences) > 0 else 1

def average_word_length(text: str) -> float:
    """Calculate the average character length of parsed words."""
    if not text:
        return 0.0
    words = re.findall(r'\b\w+\b', text)
    if not words:
        return 0.0
    total_len = sum(len(w) for w in words)
    return round(total_len / len(words), 2)

def average_sentence_length(text: str) -> float:
    """Calculate the average word count per sentence."""
    if not text:
        return 0.0
    w_count = word_count(text)
    s_count = sentence_count(text)
    if s_count == 0:
        return 0.0
    return round(w_count / s_count, 2)

def capital_ratio(text: str) -> float:
    """Calculate capitalization ratio relative to character count."""
    if not text:
        return 0.0
    caps = sum(1 for c in text if c.isupper())
    return round(caps / len(text), 4)

def digit_ratio(text: str) -> float:
    """Calculate ratio of digit characters to total length."""
    if not text:
        return 0.0
    digits = sum(1 for c in text if c.isdigit())
    return round(digits / len(text), 4)

def emoji_count(text: str) -> int:
    """Count emojis in string (ordinal representations greater than 0xFFFF)."""
    if not text:
        return 0
    return sum(1 for char in text if ord(char) > 0xffff)

def special_character_ratio(text: str) -> float:
    """Calculate ratio of non-alphanumeric and non-space characters."""
    if not text:
        return 0.0
    special = sum(1 for c in text if not c.isalnum() and not c.isspace())
    return round(special / len(text), 4)

def compile_statistics(text: str) -> Dict[str, Any]:
    """Compiles all text statistics into a standardized dictionary."""
    return {
        "character_count": character_count(text),
        "word_count": word_count(text),
        "sentence_count": sentence_count(text),
        "average_word_length": average_word_length(text),
        "average_sentence_length": average_sentence_length(text),
        "capital_ratio": capital_ratio(text),
        "digit_ratio": digit_ratio(text),
        "emoji_count": emoji_count(text),
        "special_character_ratio": special_character_ratio(text)
    }
