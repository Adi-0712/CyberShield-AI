import re
from pydantic import BaseModel, Field
from typing import List, Dict, Any

from app.services.common.text_cleaner import clean_unicode
from app.services.common.text_statistics import compile_statistics
from app.services.common.language_features import compile_language_features
from app.services.common.keyword_matcher import match_keywords
from app.services.common.regex_extractors import (
    extract_urls, extract_emails, extract_phone_numbers, 
    extract_currency_values, extract_percentages
)
from app.threat_knowledge_base.loader import tkb

class MessageFeatures(BaseModel):
    message_length: int
    word_count: int
    character_count: int
    sentence_count: int
    url_count: int
    email_count: int
    phone_number_count: int
    emoji_count: int
    capital_letter_ratio: float
    uppercase_word_count: int
    number_count: int
    currency_symbol_count: int
    percentage_symbol_count: int
    exclamation_count: int
    question_mark_count: int
    keyword_frequency: Dict[str, int]
    matched_keywords: List[str]
    keyword_density: float
    average_word_length: float
    average_sentence_length: float
    readability_score: int
    repeated_characters: bool
    repeated_punctuation: bool
    suspicious_character_ratio: float
    # TKB dynamic rule flags
    contains_telegram: bool = False
    contains_employment_fee: bool = False
    contains_otp: bool = False
    contains_banking: bool = False
    contains_urgency: bool = False
    contains_investment: bool = False
    contains_guaranteed: bool = False
    has_urls: bool = False
    contains_phishing: bool = False

class MessageFeatureExtractor:
    @staticmethod
    def extract(text: str) -> MessageFeatures:
        """
        Extract metrics from text content and cross-reference with the Threat Knowledge Base.
        """
        clean_text = clean_unicode(text)
        stats = compile_statistics(clean_text)
        lang = compile_language_features(clean_text)
        
        # Load all configured TKB keywords into a single list to query frequency
        all_tkb_keywords = []
        for word_list in tkb.keywords.values():
            all_tkb_keywords.extend(word_list)
            
        kw_data = match_keywords(clean_text, list(set(all_tkb_keywords)))
        
        excl_count = text.count('!')
        ques_count = text.count('?')
        
        words = re.findall(r'\b\w+\b', clean_text)
        upper_words = sum(1 for w in words if w.isupper() and len(w) > 1)
        
        urls = extract_urls(clean_text)
        emails = extract_emails(clean_text)
        phones = extract_phone_numbers(clean_text)
        currencies = extract_currency_values(clean_text)
        percentages = extract_percentages(clean_text)
        
        # Syllables-based Flesch score
        def count_syllables(word):
            vowels = "aeiouy"
            word = word.lower().strip(".:;!?")
            if not word:
                return 0
            count = 0
            if word[0] in vowels:
                count += 1
            for index in range(1, len(word)):
                if word[index] in vowels and word[index - 1] not in vowels:
                    count += 1
            if word.endswith("e"):
                count -= 1
            if count == 0:
                count += 1
            return count

        total_syllables = sum(count_syllables(w) for w in words)
        if stats["word_count"] > 0 and stats["sentence_count"] > 0:
            raw_score = 206.835 - 1.015 * (stats["word_count"] / stats["sentence_count"]) - 84.6 * (total_syllables / stats["word_count"])
            readability_score = min(max(int(raw_score), 0), 100)
        else:
            readability_score = 100
            
        # Determine rules flags from TKB dictionaries
        contains_telegram = any(w in clean_text.lower() for w in tkb.keywords.get("telegram", [])) or "t.me" in clean_text.lower()
        contains_employment_fee = any(w in clean_text.lower() for w in ["registration fee", "training fee", "materials fee", "certification cost", "onboarding fee"])
        contains_otp = "otp_pattern" in tkb.match_patterns(clean_text) or any(w in clean_text.lower() for w in ["otp", "one-time password", "verification code"])
        contains_banking = any(w in clean_text.lower() for w in tkb.keywords.get("banking", []))
        contains_urgency = any(w in clean_text.lower() for w in tkb.keywords.get("urgency", []))
        contains_investment = any(w in clean_text.lower() for w in tkb.keywords.get("investment", []))
        contains_guaranteed = any(w in clean_text.lower() for w in ["guaranteed", "passive income", "double money"])
        has_urls = urls["count"] > 0
        contains_phishing = any(w in clean_text.lower() for w in tkb.keywords.get("phishing", []))

        return MessageFeatures(
            message_length=stats["character_count"],
            word_count=stats["word_count"],
            character_count=stats["character_count"],
            sentence_count=stats["sentence_count"],
            url_count=urls["count"],
            email_count=emails["count"],
            phone_number_count=phones["count"],
            emoji_count=stats["emoji_count"],
            capital_letter_ratio=stats["capital_ratio"],
            uppercase_word_count=upper_words,
            number_count=len(re.findall(r'\d+', clean_text)),
            currency_symbol_count=currencies["count"],
            percentage_symbol_count=percentages["count"],
            exclamation_count=excl_count,
            question_mark_count=ques_count,
            keyword_frequency=kw_data["frequency"],
            matched_keywords=kw_data["matched_keywords"],
            keyword_density=kw_data["density"],
            average_word_length=stats["average_word_length"],
            average_sentence_length=stats["average_sentence_length"],
            readability_score=readability_score,
            repeated_characters=lang["contains_repeated_characters"],
            repeated_punctuation=bool(re.search(r'([.!?])\1{1,}', clean_text)),
            suspicious_character_ratio=stats["special_character_ratio"],
            contains_telegram=contains_telegram,
            contains_employment_fee=contains_employment_fee,
            contains_otp=contains_otp,
            contains_banking=contains_banking,
            contains_urgency=contains_urgency,
            contains_investment=contains_investment,
            contains_guaranteed=contains_guaranteed,
            has_urls=has_urls,
            contains_phishing=contains_phishing
        )
