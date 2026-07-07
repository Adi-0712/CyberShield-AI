from typing import Dict, Any

class TelegramPreprocessor:
    def preprocess_post(self, post_text: str) -> Dict[str, Any]:
        """Isolate invite links and parse body words."""
        return {
            "post_body": post_text.strip().lower(),
            "has_link": "t.me/" in post_text.lower()
        }
