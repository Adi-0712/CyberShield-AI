import re
from typing import List, Dict, Any, Tuple

def extract_urls(text: str) -> Dict[str, Any]:
    """Extract standard http/https URLs."""
    if not text:
        return {"urls": [], "count": 0}
    pattern = r'https?://[^\s]+'
    urls = re.findall(pattern, text)
    cleaned_urls = [url.rstrip('.,;!?') for url in urls]
    return {
        "urls": cleaned_urls,
        "count": len(cleaned_urls)
    }

def extract_emails(text: str) -> Dict[str, Any]:
    """Extract email addresses and compile associated domains."""
    if not text:
        return {"emails": [], "count": 0, "domains": []}
    pattern = r'[\w\.-]+@[\w\.-]+\.\w+'
    emails = re.findall(pattern, text)
    domains = [email.split('@')[1] for email in emails if '@' in email]
    return {
        "emails": emails,
        "count": len(emails),
        "domains": list(set(domains))
    }

def extract_phone_numbers(text: str) -> Dict[str, Any]:
    """Extract formatted phone numbers."""
    if not text:
        return {"phone_numbers": [], "count": 0}
    pattern = r'\+?\d{1,4}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}'
    phones = re.findall(pattern, text)
    cleaned_phones = [p.strip() for p in phones if len(re.sub(r'\D', '', p)) >= 7]
    return {
        "phone_numbers": cleaned_phones,
        "count": len(cleaned_phones)
    }

def extract_currency_values(text: str) -> Dict[str, Any]:
    """Extract currency amounts along with their symbols ($/€/£/₹)."""
    if not text:
        return {"currencies": [], "count": 0}
    pattern = r'([\$€£₹])\s*([\d,]+(?:\.\d{2})?)'
    matches = re.findall(pattern, text)
    currencies = []
    for symbol, val_str in matches:
        try:
            val = float(val_str.replace(',', ''))
            currencies.append({"symbol": symbol, "amount": val})
        except ValueError:
            continue
    return {
        "currencies": currencies,
        "count": len(currencies)
    }

def extract_percentages(text: str) -> Dict[str, Any]:
    """Extract percentage rates."""
    if not text:
        return {"percentages": [], "count": 0}
    pattern = r'(\d+(?:\.\d+)?)\s*%'
    matches = re.findall(pattern, text)
    percentages = []
    for val_str in matches:
        try:
            percentages.append(float(val_str))
        except ValueError:
            continue
    return {
        "percentages": percentages,
        "count": len(percentages)
    }

def extract_dates(text: str) -> Dict[str, Any]:
    """Extract general dates formatted in DD/MM/YYYY, YYYY-MM-DD, etc."""
    if not text:
        return {"dates": [], "count": 0}
    # Matches DD/MM/YYYY or YYYY-MM-DD formats
    pattern = r'\b(?:\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{4}[-/]\d{1,2}[-/]\d{1,2})\b'
    dates = re.findall(pattern, text)
    return {
        "dates": dates,
        "count": len(dates)
    }

def extract_usernames(text: str) -> Dict[str, Any]:
    """Extract handle usernames starting with @."""
    if not text:
        return {"usernames": [], "count": 0}
    pattern = r'(?<!\w)@([\w_]{4,32})\b'
    usernames = re.findall(pattern, text)
    return {
        "usernames": usernames,
        "count": len(usernames)
    }

def extract_hashtags(text: str) -> Dict[str, Any]:
    """Extract social tags starting with #."""
    if not text:
        return {"hashtags": [], "count": 0}
    pattern = r'#(\w+)'
    hashtags = re.findall(pattern, text)
    return {
        "hashtags": hashtags,
        "count": len(hashtags)
    }

def extract_mentions(text: str) -> Dict[str, Any]:
    """Extract mentions tags (can match similar @ pattern tags)."""
    if not text:
        return {"mentions": [], "count": 0}
    pattern = r'(?<!\w)@([\w_]{4,32})\b'
    mentions = re.findall(pattern, text)
    return {
        "mentions": mentions,
        "count": len(mentions)
    }
