from pydantic import BaseModel, Field
from typing import Dict, Any

class FeatureObject(BaseModel):
    raw_text: str
    clean_text: str
    statistics: Dict[str, Any] = Field(default_factory=dict)
    keywords: Dict[str, Any] = Field(default_factory=dict)
    entities: Dict[str, Any] = Field(default_factory=dict)
    language_features: Dict[str, Any] = Field(default_factory=dict)
    validation: Dict[str, Any] = Field(default_factory=dict)
