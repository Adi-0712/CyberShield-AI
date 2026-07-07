import re
import unicodedata
from typing import Dict, Any
from app.services.common.text_statistics import capital_ratio, emoji_count

def contains_multiple_languages(text: str) -> bool:
    """
    Check if text contains characters from multiple distinct language scripts
    (e.g., mixing Cyrillic and Latin alphabets, or Devanagari and Latin).
    """
    if not text:
        return False
        
    scripts = set()
    for char in text:
        if not char.isalpha():
            continue
        # Get character script category names (e.g. LATIN, CYRILLIC, DEVANAGARI)
        name = unicodedata.name(char, "")
        if name:
            script = name.split()[0]
            scripts.add(script)
            
    # If more than one distinct script exists, flag multiple language usage
    return len(scripts) > 1

def contains_excessive_caps(text: str) -> bool:
    """Flag if text contains excessive uppercase letters (ratio > 30%)."""
    return capital_ratio(text) > 0.30

def contains_repeated_characters(text: str) -> bool:
    """Flag if characters are repeated consecutively 4 or more times."""
    if not text:
        return False
    return bool(re.search(r'(.)\1{3,}', text))

def contains_excessive_emojis(text: str) -> bool:
    """Flag if text contains more than 4 emojis."""
    return emoji_count(text) > 4

def contains_obfuscated_text(text: str) -> bool:
    """
    Flag if text looks like obfuscated target terms
    (e.g. using numbers as letters: l0g1n, paypa1, cr7pto).
    """
    if not text:
        return False
    # Check for mixed numbers inside alphabetical words
    obfuscation_patterns = [
        r'\b[a-zA-Z]+\d+[a-zA-Z]+\b',  # e.g., l0g1n
        r'\b\d+[a-zA-Z]+\d+\b',        # e.g., 0tp
        r'[fF]r[eE]{2,}'               # repeated e
    ]
    for pattern in obfuscation_patterns:
        if re.search(pattern, text):
            return True
    return False

def contains_unicode_tricks(text: str) -> bool:
    """
    Flag if text contains unicode tricks like Right-to-Left Override (RLO)
    characters or mixed Cyrillic homoglyphs in Latin strings.
    """
    if not text:
        return False
        
    # Check for RTL override control char (U+202E)
    if "\u202e" in text.lower():
        return True
        
    # Check for homoglyph substitution (combining Latin & Cyrillic scripts inside single words)
    words = re.findall(r'\b\w+\b', text)
    for word in words:
        scripts = set()
        for char in word:
            if not char.isalpha():
                continue
            name = unicodedata.name(char, "")
            if name:
                script = name.split()[0]
                scripts.add(script)
        if len(scripts) > 1:
            return True
            
    return False

def compile_language_features(text: str) -> Dict[str, Any]:
    """Compiles all language feature indicators into a standardized dictionary."""
    return {
        "contains_multiple_languages": contains_multiple_languages(text),
        "contains_excessive_caps": contains_excessive_caps(text),
        "contains_repeated_characters": contains_repeated_characters(text),
        "contains_excessive_emojis": contains_excessive_emojis(text),
        "contains_obfuscated_text": contains_obfuscated_text(text),
        "contains_unicode_tricks": contains_unicode_tricks(text)
    }
