from typing import Dict, Any

class JobPreprocessor:
    def parse_job_description(self, text: str) -> Dict[str, Any]:
        """Extract text blocks and meta elements from descriptions."""
        return {
            "text": text.strip(),
            "length": len(text)
        }
