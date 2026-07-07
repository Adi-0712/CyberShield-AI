# Configuration lists for threat detection signatures

URGENCY_WORDS = [
    "urgent", "immediate", "act now", "action required", "verify", 
    "now", "deadline", "fast", "asap", "hurry", "limited time"
]

FINANCIAL_WORDS = [
    "claim", "gift card", "prize", "invoice", "bank", "payment", 
    "refund", "cash", "bonus", "winner", "congratulations", 
    "salary", "deposit", "fee", "wire", "transfer", "upi", "crypto",
    "bitcoin", "usdt"
]

THREAT_WORDS = [
    "otp", "hack", "compromised", "auth", "secure", "login", 
    "signin", "password", "credential", "suspend", "block", "restrict"
]

# Combined suspicious keyword list config
SUSPICIOUS_KEYWORDS = list(set(URGENCY_WORDS + FINANCIAL_WORDS + THREAT_WORDS))
