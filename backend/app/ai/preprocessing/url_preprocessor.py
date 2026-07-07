from typing import Dict, Any

class UrlPreprocessor:
    def parse_components(self, url: str) -> Dict[str, str]:
        """Isolate domain, path, and queries."""
        return {
            "raw": url,
            "domain": url.split("//")[-1].split("/")[0] if "//" in url else url.split("/")[0]
        }
