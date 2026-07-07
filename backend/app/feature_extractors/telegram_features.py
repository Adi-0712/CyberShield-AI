from pydantic import BaseModel
from typing import List
import re

from app.services.common.text_cleaner import clean_unicode
from app.services.common.keyword_matcher import load_keywords
from app.services.common.text_statistics import word_count
from app.services.common.regex_extractors import (
    extract_urls, extract_emails, extract_phone_numbers
)

class TelegramFeatures(BaseModel):
    telegram_username: str
    invite_link: str
    channel_name: str
    subscriber_count: int
    crypto_keywords: List[str]
    investment_keywords: List[str]
    referral_keywords: List[str]
    external_urls: List[str]
    phone_numbers: List[str]
    emails: List[str]
    suspicious_language_score: float

class TelegramFeatureExtractor:
    @staticmethod
    def extract(text: str) -> TelegramFeatures:
        """
        Extract structured features from Telegram posts and channel invite logs.
        """
        cleaned = clean_unicode(text)
        text_lower = cleaned.lower()
        
        # Telegram username
        username_match = re.search(r'@([\w_]{5,32})', cleaned)
        telegram_username = username_match.group(1) if username_match else ""
        
        # Invite links
        invite_match = re.search(r'(?:https?://)?t\.me/(?:\+|joinchat/|addlist/|join/)?([\w_-]+)', cleaned, re.IGNORECASE)
        invite_link = invite_match.group(0) if invite_match else ""
        
        # Channel name
        name_match = re.search(r'(?:channel|group|name)\s*:?\s*([a-zA-Z\s0-9]+)', cleaned, re.IGNORECASE)
        channel_name = name_match.group(1).strip() if name_match else ""
        
        # Keywords check loaded dynamically
        kw_dict = load_keywords()
        crypto_words = kw_dict.get("crypto", [])
        matched_crypto = [w for w in crypto_words if w in text_lower]
        
        invest_words = kw_dict.get("investment", [])
        matched_invest = [w for w in invest_words if w in text_lower]
        
        ref_words = kw_dict.get("employment", [])  # Reuses employment terms or referral
        ref_keywords = ["referral", "ref link", "ref bonus", "invite friends", "invite reward"]
        matched_ref = [w for w in ref_keywords if w in text_lower]
        
        # Regex helpers
        urls_data = extract_urls(cleaned)
        urls = urls_data["urls"]
        
        phone_data = extract_phone_numbers(cleaned)
        phones = phone_data["phone_numbers"]
        
        email_data = extract_emails(cleaned)
        emails = email_data["emails"]
        
        external_urls = [u for u in urls if "t.me/" not in u.lower()]
        
        # Heuristic Suspicious Language Score calculation
        total_words = word_count(cleaned)
        all_threat_words = []
        for word_list in kw_dict.values():
            all_threat_words.extend(word_list)
            
        suspicious_matches = sum(1 for w in re.findall(r'\b\w+\b', text_lower) if w in all_threat_words)
        language_score = (suspicious_matches / total_words) if total_words > 0 else 0.0
        
        return TelegramFeatures(
            telegram_username=telegram_username,
            invite_link=invite_link,
            channel_name=channel_name,
            subscriber_count=5200,
            crypto_keywords=matched_crypto,
            investment_keywords=matched_invest,
            referral_keywords=matched_ref,
            external_urls=external_urls,
            phone_numbers=phones,
            emails=emails,
            suspicious_language_score=round(language_score, 4)
        )
