import re
from typing import Dict, Any, List

THREAT_LIBRARY = [
    {
        "threat_id": "THREAT-LOTTERY",
        "category": "Lottery Scam",
        "severity": "HIGH",
        "risk_weight": 30,
        "keywords": ["won", "winner", "prize", "lottery", "reward", "cash", "megamillions"],
        "suspicious_phrases": ["you won", "claim your prize", "lucky winner", "congratulations"],
        "recommendations": [
            "Never pay upfront fees to claim any prize.",
            "Verify lottery authenticity via official channels."
        ],
        "explainability_text": "lottery scam language",
        "modules": ["message-shield", "telegram-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-BANKING",
        "category": "Banking Scam",
        "severity": "CRITICAL",
        "risk_weight": 35,
        "keywords": ["bank", "account", "checking", "savings", "wire"],
        "suspicious_phrases": ["verify bank account", "your bank account has been", "suspicious activity detected"],
        "recommendations": [
            "Banks will never ask for PINs or passwords.",
            "Contact your bank using the phone number on your card."
        ],
        "explainability_text": "unauthorized banking request pattern",
        "modules": ["message-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-OTP",
        "category": "OTP Scam",
        "severity": "CRITICAL",
        "risk_weight": 35,
        "keywords": ["otp", "passcode", "sms", "verification", "code", "one-time"],
        "suspicious_phrases": ["share your otp", "send verification code", "verify your phone"],
        "recommendations": [
            "Never share your OTP with anyone.",
            "OTP is the final verification key; protect it."
        ],
        "explainability_text": "credential harvesting signature",
        "modules": ["message-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-UPI",
        "category": "UPI Scam",
        "severity": "CRITICAL",
        "risk_weight": 30,
        "keywords": ["upi", "gpay", "phonepe", "paytm", "bhim", "collect"],
        "suspicious_phrases": ["collect request", "enter upi pin", "scan upi qr"],
        "recommendations": [
            "UPI PIN is only needed to send money, never to receive.",
            "Decline suspicious collect requests."
        ],
        "explainability_text": "unauthorized payment request",
        "modules": ["message-shield", "qr-shield"]
    },
    {
        "threat_id": "THREAT-KYC",
        "category": "KYC Scam",
        "severity": "HIGH",
        "risk_weight": 30,
        "keywords": ["kyc", "pan", "aadhaar", "identity", "update", "document"],
        "suspicious_phrases": ["kyc suspension", "update kyc details", "account will be suspended"],
        "recommendations": [
            "Submit KYC details only on official portals.",
            "Never share documents via unverified chat links."
        ],
        "explainability_text": "coercive identity verification",
        "modules": ["message-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-PHISHING",
        "category": "Phishing",
        "severity": "HIGH",
        "risk_weight": 25,
        "keywords": ["click", "link", "portal", "access", "secure", "update"],
        "suspicious_phrases": ["click here", "login here", "verify identity", "update password"],
        "recommendations": [
            "Do not click links in unsolicited messages.",
            "Hover over links to verify the actual domain URL."
        ],
        "explainability_text": "suspicious redirect link",
        "modules": ["message-shield", "link-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-FAKELOGIN",
        "category": "Fake Login",
        "severity": "CRITICAL",
        "risk_weight": 30,
        "keywords": ["signin", "login", "password", "credential", "auth", "session"],
        "suspicious_phrases": ["expired session", "re-authenticate", "sign in to proceed"],
        "recommendations": [
            "Always check the browser address bar for official HTTPS domains.",
            "Use a password manager to auto-fill logins safely."
        ],
        "explainability_text": "fake login portal spoofing",
        "modules": ["message-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-QR",
        "category": "QR Fraud",
        "severity": "HIGH",
        "risk_weight": 30,
        "keywords": ["qr", "scan", "code", "barcode", "image"],
        "suspicious_phrases": ["scan this qr", "scan code to receive", "scan for checkout"],
        "recommendations": [
            "Inspect physical QR codes for overlays.",
            "Verify the decoded URL before opening or authorizing transactions."
        ],
        "explainability_text": "suspicious QR redirection",
        "modules": ["message-shield", "qr-shield"]
    },
    {
        "threat_id": "THREAT-INVESTMENT",
        "category": "Investment Scam",
        "severity": "CRITICAL",
        "risk_weight": 30,
        "keywords": ["investment", "profit", "returns", "guaranteed", "wealth", "passive"],
        "suspicious_phrases": ["double your money", "guaranteed returns", "high yield profit"],
        "recommendations": [
            "Unrealistic returns are always scams.",
            "Verify broker license on government registration databases."
        ],
        "explainability_text": "unrealistic financial promise",
        "modules": ["message-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-CRYPTO",
        "category": "Crypto Scam",
        "severity": "HIGH",
        "risk_weight": 25,
        "keywords": ["crypto", "bitcoin", "eth", "wallet", "seed", "airdrop"],
        "suspicious_phrases": ["seed phrase", "crypto signals", "private key check"],
        "recommendations": [
            "Never share your wallet seed phrase or private keys.",
            "Avoid unverified crypto token airdrops."
        ],
        "explainability_text": "crypto assets harvesting",
        "modules": ["message-shield", "telegram-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-TELEGRAM",
        "category": "Telegram Scam",
        "severity": "MEDIUM",
        "risk_weight": 20,
        "keywords": ["telegram", "vip", "channel", "group", "join", "admin"],
        "suspicious_phrases": ["join our telegram", "telegram vip group", "chat on telegram"],
        "recommendations": [
            "Do not move communication to anonymous chat groups.",
            "Block unverified Telegram recruitment agents."
        ],
        "explainability_text": "off-platform communication routing",
        "modules": ["message-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-FAKEJOB",
        "category": "Fake Job",
        "severity": "HIGH",
        "risk_weight": 30,
        "keywords": ["salary", "remote", "job", "offer", "part-time", "hiring"],
        "suspicious_phrases": ["job offer", "work from home part-time", "easy online tasks"],
        "recommendations": [
            "Verify the recruiter's credentials on LinkedIn or official channels.",
            "Genuine jobs never hire without formal interviews."
        ],
        "explainability_text": "fake recruitment scheme",
        "modules": ["message-shield", "job-shield"]
    },
    {
        "threat_id": "THREAT-TRAINING",
        "category": "Training Fee Scam",
        "severity": "HIGH",
        "risk_weight": 30,
        "keywords": ["training", "fee", "materials", "certification", "upfront"],
        "suspicious_phrases": ["training fee before", "pay for certification", "buy training materials"],
        "recommendations": [
            "Employers must provide free training and tools.",
            "Never pay money to start a job."
        ],
        "explainability_text": "upfront training cost trap",
        "modules": ["message-shield", "job-shield"]
    },
    {
        "threat_id": "THREAT-REGISTRATION",
        "category": "Registration Fee Scam",
        "severity": "HIGH",
        "risk_weight": 30,
        "keywords": ["registration", "deposit", "onboarding", "refundable", "fee"],
        "suspicious_phrases": ["registration fee", "refundable security deposit", "onboarding charge"],
        "recommendations": [
            "Genuine job applications are always free.",
            "Decline requests demanding upfront security deposits."
        ],
        "explainability_text": "job application registration fee scam",
        "modules": ["message-shield", "job-shield"]
    },
    {
        "threat_id": "THREAT-DELIVERY",
        "category": "Delivery Scam",
        "severity": "MEDIUM",
        "risk_weight": 20,
        "keywords": ["package", "parcel", "delivery", "shipping", "courier", "unpaid"],
        "suspicious_phrases": ["missed delivery", "unpaid customs duty", "reschedule shipment"],
        "recommendations": [
            "Verify package tracking status directly on the official courier website.",
            "Never click links claiming unpaid custom duties."
        ],
        "explainability_text": "delivery or custom duty trap",
        "modules": ["message-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-GOVERNMENT",
        "category": "Government Impersonation",
        "severity": "CRITICAL",
        "risk_weight": 35,
        "keywords": ["official", "police", "customs", "court", "fbi", "tax"],
        "suspicious_phrases": ["arrest warrant", "customs warning", "tax clearance required"],
        "recommendations": [
            "Government agencies never contact you via SMS demanding immediate payment.",
            "Contact the official department directly to verify alerts."
        ],
        "explainability_text": "government authority impersonation",
        "modules": ["message-shield", "link-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-TECHSUPPORT",
        "category": "Tech Support Scam",
        "severity": "HIGH",
        "risk_weight": 25,
        "keywords": ["support", "virus", "infected", "helpdesk", "agent", "tollfree"],
        "suspicious_phrases": ["system compromised", "call support immediately", "virus warning popup"],
        "recommendations": [
            "Never grant remote access to unverified agents.",
            "Close browser popups claiming your computer is infected."
        ],
        "explainability_text": "fake support alert scam",
        "modules": ["message-shield", "link-shield"]
    },
    {
        "threat_id": "THREAT-IDENTITY",
        "category": "Identity Theft",
        "severity": "CRITICAL",
        "risk_weight": 35,
        "keywords": ["ssn", "identity", "stolen", "documents", "passport", "personal"],
        "suspicious_phrases": ["send copy of passport", "share ssn details", "verify birth date"],
        "recommendations": [
            "Keep your identity cards and documents secure.",
            "Never upload copies of government IDs to unverified platforms."
        ],
        "explainability_text": "sensitive PII harvesting request",
        "modules": ["message-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-GIVEAWAY",
        "category": "Fake Giveaway",
        "severity": "MEDIUM",
        "risk_weight": 20,
        "keywords": ["giveaway", "free", "gift", "iphone", "spin", "win"],
        "suspicious_phrases": ["free iphone giveaway", "spin to win", "free gift card"],
        "recommendations": [
            "If it sounds too good to be true, it is.",
            "Verify giveaways on the brand's official social media channels."
        ],
        "explainability_text": "unrealistic gift giveaway lure",
        "modules": ["message-shield", "link-shield", "telegram-shield"]
    },
    {
        "threat_id": "THREAT-ROMANCE",
        "category": "Romance Scam",
        "severity": "MEDIUM",
        "risk_weight": 20,
        "keywords": ["love", "darling", "emergency", "funds", "travel", "help"],
        "suspicious_phrases": ["need help for travel", "send emergency money", "cannot meet in person"],
        "recommendations": [
            "Never send money to someone you have only met online.",
            "Be cautious of individuals who refuse to video call."
        ],
        "explainability_text": "emotional manipulation pattern",
        "modules": ["message-shield", "telegram-shield"]
    }
]
