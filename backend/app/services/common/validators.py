import re
from typing import Dict, Any
from urllib.parse import urlparse

def validate_message(text: str) -> Dict[str, Any]:
    """Validate raw text messages."""
    if not text or not text.strip():
        return {"is_valid": False, "error": "Message input payload cannot be empty."}
    if len(text) > 10000:
        return {"is_valid": False, "error": "Message payload size exceeds 10,000 character limit."}
    return {"is_valid": True, "error": ""}

def validate_url(url: str) -> Dict[str, Any]:
    """Validate structure and length of URL input."""
    if not url or not url.strip():
        return {"is_valid": False, "error": "URL target cannot be empty."}
    if len(url) > 2048:
        return {"is_valid": False, "error": "URL size exceeds 2048 character limit."}
        
    url_stripped = url.strip()
    # Normalize scheme prefix for urlparse verification
    if not re.match(r'^[a-zA-Z]+://', url_stripped):
        url_parsed_str = "http://" + url_stripped
    else:
        url_parsed_str = url_stripped
        
    try:
        parsed = urlparse(url_parsed_str)
        # Check netloc hostname
        netloc = parsed.netloc or parsed.path.split('/')[0]
        if not netloc or '.' not in netloc:
            return {"is_valid": False, "error": "URL has an invalid domain host format."}
    except Exception as e:
        return {"is_valid": False, "error": f"Failed to parse URL path structure: {str(e)}"}
        
    return {"is_valid": True, "error": ""}

def validate_qr_text(text: str) -> Dict[str, Any]:
    """Validate decoded QR payload text."""
    if not text or not text.strip():
        return {"is_valid": False, "error": "Decoded QR string payload cannot be empty."}
    if len(text) > 4096:
        return {"is_valid": False, "error": "QR text exceeds 4096 character limit."}
    return {"is_valid": True, "error": ""}

def validate_job_text(text: str) -> Dict[str, Any]:
    """Validate job description payload format."""
    if not text or not text.strip():
        return {"is_valid": False, "error": "Job posting description cannot be empty."}
    if len(text) < 10:
        return {"is_valid": False, "error": "Job posting text is too short to parse."}
    if len(text) > 15000:
        return {"is_valid": False, "error": "Job posting text exceeds 15,000 character limit."}
    return {"is_valid": True, "error": ""}

def validate_telegram_text(text: str) -> Dict[str, Any]:
    """Validate Telegram invite or channel message logs."""
    if not text or not text.strip():
        return {"is_valid": False, "error": "Telegram text content cannot be empty."}
    if len(text) > 8000:
        return {"is_valid": False, "error": "Telegram text content exceeds 8000 character limit."}
    return {"is_valid": True, "error": ""}
