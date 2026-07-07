import os
import json
import re
from typing import Dict, Any, List

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

class ThreatKnowledgeBaseLoader:
    def __init__(self):
        self.keywords = self._load_json("keywords", "keywords.json")
        self.patterns = self._load_json("patterns", "patterns.json")
        self.rules = self._load_json("rules", "rules.json")
        self.whitelist = self._load_json("whitelist", "whitelist.json")
        self.blacklist = self._load_json("blacklist", "blacklist.json")
        self.threat_profiles = self._load_json("threat_profiles", "threat_profiles.json")

    def _load_json(self, folder: str, filename: str) -> Any:
        path = os.path.join(BASE_DIR, folder, filename)
        if not os.path.exists(path):
            return {}
        try:
            with open(path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}

    def match_patterns(self, text: str) -> List[str]:
        """Check if any of the configured patterns match in the text."""
        matched = []
        for name, pattern_str in self.patterns.items():
            try:
                if re.search(pattern_str, text, re.IGNORECASE):
                    matched.append(name)
            except Exception:
                continue
        return matched

    def evaluate_rules(self, features_dict: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Evaluate the rules against features dictionary and return matched rules list."""
        matched_rules = []
        for rule in self.rules:
            criteria = rule.get("criteria", {})
            match = True
            for key, val in criteria.items():
                if features_dict.get(key) != val:
                    match = False
                    break
            if match:
                matched_rules.append(rule)
        return matched_rules

# Export a single global instance for loader calls
tkb = ThreatKnowledgeBaseLoader()
