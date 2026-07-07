from typing import List, Dict, Any
import re

class DatasetStatistics:
    @staticmethod
    def compute_statistics(
        data: List[Dict[str, Any]], 
        text_column: str = "text", 
        label_column: str = "label"
    ) -> Dict[str, Any]:
        """
        Computes statistical parameters across a list of dataset rows.
        Generates class distributions, duplicate metrics, and token lengths.
        """
        sample_count = len(data)
        class_dist = {}
        total_text_length = 0
        text_samples_count = 0
        url_count = 0
        email_count = 0
        phone_count = 0
        missing_values = 0
        duplicate_count = 0
        seen = set()

        url_pattern = re.compile(r'https?://\S+|\[URL\]')
        email_pattern = re.compile(r'[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+|\[EMAIL\]')
        phone_pattern = re.compile(r'\+?\d{1,4}[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}|\[PHONE\]')

        for row in data:
            if not isinstance(row, dict):
                continue
            
            # Check duplicate
            serialized = str(sorted(row.items()))
            if serialized in seen:
                duplicate_count += 1
            else:
                seen.add(serialized)

            # Label mapping check
            label = row.get(label_column)
            if label is not None:
                class_dist[str(label)] = class_dist.get(str(label), 0) + 1
            else:
                missing_values += 1

            # Text fields audit
            text_val = row.get(text_column)
            if text_val is not None:
                text_str = str(text_val)
                total_text_length += len(text_str)
                text_samples_count += 1

                # Pattern aggregates
                url_count += len(url_pattern.findall(text_str))
                email_count += len(email_pattern.findall(text_str))
                phone_count += len(phone_pattern.findall(text_str))
            else:
                missing_values += 1

        avg_text_length = round(total_text_length / text_samples_count, 2) if text_samples_count > 0 else 0.0

        return {
            "sample_count": sample_count,
            "class_distribution": class_dist,
            "average_text_length": avg_text_length,
            "url_count": url_count,
            "email_count": email_count,
            "phone_count": phone_count,
            "keyword_distribution": {},
            "language_distribution": {"en": sample_count},
            "duplicate_count": duplicate_count,
            "missing_values_count": missing_values
        }
