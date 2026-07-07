import re
from typing import List, Dict, Any, Tuple

def extract_urls(text: str) -> List[str]:
    """Extract standard http/https URLs."""
    return re.findall(r'https?://[^\s]+', text)

def extract_emails(text: str) -> List[str]:
    """Extract general email addresses."""
    return re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', text)

def extract_phone_numbers(text: str) -> List[str]:
    """Extract general formatted phone numbers."""
    return re.findall(r'\+?\d{1,4}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}', text)

def extract_currency_values(text: str) -> List[Tuple[str, float]]:
    """
    Extract currency symbols ($/€/£/₹) and decimal numbers.
    Returns a list of tuples: (symbol, amount).
    """
    pattern = r'([\$€£₹])\s*([\d,]+(?:\.\d{2})?)'
    matches = re.findall(pattern, text)
    results = []
    for symbol, val_str in matches:
        try:
            val = float(val_str.replace(',', ''))
            results.append((symbol, val))
        except ValueError:
            continue
    return results

def extract_percentages(text: str) -> List[float]:
    """Extract percentage numeric values (e.g. 50%)."""
    matches = re.findall(r'(\d+(?:\.\d+)?)\s*%', text)
    results = []
    for val_str in matches:
        try:
            results.append(float(val_str))
        except ValueError:
            continue
    return results

def extract_keywords(text: str, keyword_list: List[str]) -> Dict[str, Any]:
    """
    Calculate matched keywords, frequency, and density.
    """
    text_lower = text.lower()
    words = re.findall(r'\b\w+\b', text_lower)
    total_words = len(words)
    
    matches = {}
    total_matches = 0
    for keyword in keyword_list:
        kw_lower = keyword.lower()
        kw_matches = len(re.findall(r'\b' + re.escape(kw_lower) + r'\b', text_lower))
        if kw_matches > 0:
            matches[keyword] = kw_matches
            total_matches += kw_matches
            
    density = (total_matches / total_words) if total_words > 0 else 0.0
    return {
        "matched_keywords": list(matches.keys()),
        "frequency": matches,
        "total_matches": total_matches,
        "density": round(density, 4)
    }

def normalize_text(text: str) -> str:
    """Normalize text spacing and case."""
    return " ".join(text.split()).strip()

def clean_input(text: str) -> str:
    """Strip malicious control characters or excessively long lines."""
    cleaned = re.sub(r'[^\x20-\x7E\n\r\t]', '', text)
    return cleaned.strip()
