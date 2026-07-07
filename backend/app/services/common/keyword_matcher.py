import os
import json
import re
from typing import List, Dict, Any

# Resolve configuration file path dynamically
CONFIG_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
    "core",
    "keywords_config.json"
)

def load_keywords() -> Dict[str, List[str]]:
    """Load configurable keyword categories from the core JSON file."""
    if not os.path.exists(CONFIG_PATH):
        # Graceful fallback mapping if config doesn't exist
        return {
            "threat": [], "financial": [], "urgency": [], "banking": [],
            "investment": [], "crypto": [], "employment": [], "telegram": [], "qr": []
        }
    try:
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {
            "threat": [], "financial": [], "urgency": [], "banking": [],
            "investment": [], "crypto": [], "employment": [], "telegram": [], "qr": []
        }

def match_keywords(text: str, keywords: List[str]) -> Dict[str, Any]:
    """Calculate occurrences, lists, and matching density for keyword arrays."""
    if not text or not keywords:
        return {"matched_keywords": [], "frequency": {}, "total_matches": 0, "density": 0.0}
        
    text_lower = text.lower()
    words = re.findall(r'\b\w+\b', text_lower)
    total_words = len(words)
    
    matches = {}
    total_matches = 0
    for keyword in keywords:
        kw_lower = keyword.lower()
        # Escaping regex targets to prevent compile errors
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

def match_all_categories(text: str) -> Dict[str, Any]:
    """Matches text against all configured keyword classifications."""
    categories = load_keywords()
    results = {}
    for category_name, words_list in categories.items():
        results[category_name] = match_keywords(text, words_list)
    return results
