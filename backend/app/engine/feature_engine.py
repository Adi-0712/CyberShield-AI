from typing import Union
from app.feature_extractors import (
    MessageFeatureExtractor, MessageFeatures,
    UrlFeatureExtractor, UrlFeatures,
    QrFeatureExtractor, QrFeatures,
    JobFeatureExtractor, JobFeatures,
    TelegramFeatureExtractor, TelegramFeatures
)

class FeatureEngine:
    @staticmethod
    def extract_features(payload: str, module: str) -> Union[
        MessageFeatures, UrlFeatures, QrFeatures, JobFeatures, TelegramFeatures
    ]:
        """
        Feature Extraction Dispatch Router.
        Converts the text payload into standard Pydantic feature formats.
        """
        if module == "message-shield":
            return MessageFeatureExtractor.extract(payload)
        elif module == "link-shield":
            return UrlFeatureExtractor.extract(payload)
        elif module == "qr-shield":
            return QrFeatureExtractor.extract(payload)
        elif module == "job-shield":
            return JobFeatureExtractor.extract(payload)
        elif module == "telegram-shield":
            return TelegramFeatureExtractor.extract(payload)
        else:
            raise ValueError(f"Unknown module type encountered: {module}")
