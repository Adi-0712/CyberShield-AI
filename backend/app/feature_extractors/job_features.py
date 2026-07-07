from pydantic import BaseModel
from typing import List
import re

from app.services.common.text_cleaner import clean_unicode
from app.services.common.keyword_matcher import load_keywords
from app.services.common.regex_extractors import (
    extract_emails, extract_phone_numbers, extract_currency_values
)

class JobFeatures(BaseModel):
    salary_detection: bool
    salary_amount: float
    currency_detection: str
    email_extraction: str
    company_website: str
    company_domain: str
    telegram_username: str
    whatsapp_number: str
    registration_fee_detection: bool
    training_fee_detection: bool
    urgency_keywords: List[str]
    remote_job_detection: bool
    experience_requirement: str
    degree_requirement: str
    location_detection: str
    interview_mention: bool
    grammar_placeholder: int

class JobFeatureExtractor:
    @staticmethod
    def extract(text: str) -> JobFeatures:
        """
        Extract detailed recruitment attributes from job descriptions.
        """
        cleaned = clean_unicode(text)
        text_lower = cleaned.lower()
        
        # Emails
        email_data = extract_emails(cleaned)
        emails = email_data["emails"]
        email_extraction = emails[0] if emails else ""
        
        company_domain = ""
        if email_extraction:
            company_domain = email_data["domains"][0] if email_data["domains"] else ""
            
        # Currency & Salary Detection
        currency_data = extract_currency_values(cleaned)
        salary_amount = 0.0
        currency_detection = "None"
        salary_detection = False
        
        if currency_data["currencies"]:
            salary_detection = True
            currency_detection = currency_data["currencies"][0]["symbol"]
            salary_amount = currency_data["currencies"][0]["amount"]
        else:
            match = re.search(r'(?:salary|pay|compensation)\s*:?\s*(?:usd|inr|eur)?\s*([\d,]+)', text_lower)
            if match:
                salary_detection = True
                try:
                    salary_amount = float(match.group(1).replace(',', ''))
                except ValueError:
                    pass
                    
        # Onboarding fees
        has_reg_fee = any(word in text_lower for word in ["registration", "deposit", "upfront", "payment required"])
        has_train_fee = any(word in text_lower for word in ["training fee", "materials fee", "certification cost"])
        
        # Recruiter usernames
        tg_match = re.search(r'(?:t\.me/|@)([\w_]{5,32})', cleaned)
        telegram_username = tg_match.group(1) if tg_match else ""
        
        phone_data = extract_phone_numbers(cleaned)
        phones = phone_data["phone_numbers"]
        whatsapp_number = phones[0] if (phones and ("whatsapp" in text_lower or "wa.me" in text_lower)) else ""
        
        # Load urgency keywords dynamically
        kw_dict = load_keywords()
        urg_words = kw_dict.get("urgency", [])
        matched_urgency = [word for word in urg_words if word in text_lower]
        
        # Remote detection
        is_remote = any(word in text_lower for word in ["remote", "work from home", "home-based", "wfh"])
        
        # Experience Requirement
        exp_match = re.search(r'(\d+\s*-\s*\d+|\d+\+?)\s*(?:years?|yrs?)\s*(?:of\s*)?experience', text_lower)
        experience_requirement = exp_match.group(0) if exp_match else ("No experience required" if "no experience" in text_lower else "Unspecified")
        
        # Degree Requirement
        degree = "None"
        for deg in ["bachelor", "master", "degree", "diploma", "phd", "high school"]:
            if deg in text_lower:
                degree = deg.capitalize()
                break
                
        # Location Detection
        loc_match = re.search(r'(?:location|loc|in)\s*:?\s*([a-zA-Z\s,]+)', cleaned, re.IGNORECASE)
        location_detection = loc_match.group(1).strip() if loc_match else ("Remote" if is_remote else "Unspecified")
        
        # Interview mentions
        has_interview = any(word in text_lower for word in ["interview", "zoom", "teams", "skype", "meet"])
        
        # Company website
        web_match = re.search(r'www\.[\w\.-]+\.\w+', text_lower)
        company_website = web_match.group(0) if web_match else ""
        
        return JobFeatures(
            salary_detection=salary_detection,
            salary_amount=salary_amount,
            currency_detection=currency_detection,
            email_extraction=email_extraction,
            company_website=company_website,
            company_domain=company_domain,
            telegram_username=telegram_username,
            whatsapp_number=whatsapp_number,
            registration_fee_detection=has_reg_fee,
            training_fee_detection=has_train_fee,
            urgency_keywords=matched_urgency,
            remote_job_detection=is_remote,
            experience_requirement=experience_requirement,
            degree_requirement=degree,
            location_detection=location_detection,
            interview_mention=has_interview,
            grammar_placeholder=90
        )
