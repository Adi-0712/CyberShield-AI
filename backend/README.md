# CyberShield AI Backend - Architecture Foundation

This directory houses the backend architecture of **CyberShield AI**, a cybersecurity threat intelligence platform. The architecture is engineered using **FastAPI**, **Pydantic**, and **Uvicorn**.

## Directory Structure

```text
backend/
├── app/
│   ├── api/
│   │   ├── routers/       # Router endpoints (analyze, metrics)
│   ├── ai/                # Modular AI Infrastructure package
│   │   ├── models/        # Model configurations profiles
│   │   │   └── model_configs.json
│   │   ├── training/      # Future training parameters scripts
│   │   ├── datasets/      # Data store raw/processed splits
│   │   │   ├── raw/
│   │   │   ├── clean/
│   │   │   ├── processed/
│   │   │   ├── training/
│   │   │   ├── validation/
│   │   │   ├── testing/
│   │   │   ├── metadata/
│   │   │   └── exports/
│   │   ├── preprocessing/ # Skeletons cleaning strings
│   │   │   ├── text_preprocessor.py
│   │   │   ├── url_preprocessor.py
│   │   │   ├── job_preprocessor.py
│   │   │   ├── telegram_preprocessor.py
│   │   │   └── qr_preprocessor.py
│   │   ├── pipelines/     # Skeletons connecting ML prediction flows
│   │   │   ├── message_pipeline.py
│   │   │   ├── url_pipeline.py
│   │   │   ├── qr_pipeline.py
│   │   │   ├── job_pipeline.py
│   │   │   └── telegram_pipeline.py
│   │   ├── registry/      # central model registry
│   │   │   └── model_registry.py
│   │   ├── interfaces/    # abstract base models interface class
│   │   │   └── model_interface.py
│   │   ├── evaluation/    # accuracy and precision score scripts
│   │   │   └── metrics.py
│   │   ├── data_engineering/ # Dataset loading, cleaning, validation modules
│   │   │   ├── loader.py
│   │   │   ├── validator.py
│   │   │   ├── cleaner.py
│   │   │   ├── normalizer.py
│   │   │   ├── preprocessor.py
│   │   │   ├── label_mapper.py
│   │   │   ├── splitter.py
│   │   │   ├── statistics.py
│   │   │   ├── exporter.py
│   │   │   ├── dataset_manager.py
│   │   │   └── dataset_utility.py # CLI management utility wrapper
│   │   └── utils/
│   ├── core/              # Global utilities, logging, exceptions
│   │   └── keywords.py    # Threat and financial word lists configuration
│   ├── database/          # Database motor connection shells
│   ├── engine/            # Modular evaluation engine implementations
│   │   ├── threat_engine.py
│   │   ├── feature_engine.py
│   │   ├── risk_engine.py
│   │   ├── explanation_engine.py
│   │   ├── report_engine.py
│   │   ├── hybrid_engine.py      # HIE orchestrator
│   │   ├── decision_engine.py    # Primary & secondary categorization
│   │   ├── correlation_engine.py # Multi-vector relationship checking
│   │   ├── confidence_engine.py  # Heuristic confidence calculator
│   │   ├── severity_engine.py    # Numerical risk mapping
│   │   └── recommendation_engine.py # dynamic recommendations compiler
│   ├── feature_extractors/# Specialized attribute parsers
│   │   ├── message_features.py
│   │   ├── url_features.py
│   │   ├── qr_features.py
│   │   ├── job_features.py
│   │   └── telegram_features.py
│   ├── middleware/        # CORS and performance filters
│   ├── models/            # ODM database models
│   ├── schemas/           # Pydantic schemas (request / response validation)
│   ├── services/          # Unified pipeline orchestrator service
│   ├── threat_knowledge_base/ # Central cyber threat repository
│   │   ├── keywords/      # 20-30 words lists configs
│   │   ├── patterns/      # regex rules (BTC/ETH, IFSC, UPI)
│   │   ├── rules/         # conditional scoring rules
│   │   ├── whitelist/     # trusted banks and domains
│   │   ├── blacklist/     # suspicious TLDs and spam keywords
│   │   ├── threat_profiles/ # solution details and baseline severity
│   │   └── loader.py      # package database configuration loader
│   ├── utils/             # Reusable helper libraries
│   │   ├── helpers.py     # Regex and math analysis tools
│   │   └── test_samples.py# Modular verification templates
│   ├── config.py          # Environment settings loader
│   └── main.py            # FastAPI main application file
├── requirements.txt       # Dependencies manifest
├── .env.example           # Environment template
└── .env                   # Active environment parameters
```

## Setup & Running

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run Server**:
   ```bash
   uvicorn app.main:app --reload
   ```
   The API will be available on **`http://localhost:8000/`**.
   Documentation is accessible at **`http://localhost:8000/docs`**.

---

## Hybrid Threat Intelligence Engine (TIE) Architecture

CyberShield AI employs a modular, pipeline-driven **Hybrid Threat Intelligence Engine (TIE)** designed to decouple feature extraction, threat heuristics, risk evaluation, and explanation generation:

```text
Request Payload (Message, URL, QR, Job, Telegram)
       │
       ▼
Feature Extractors (message_features.py, url_features.py, etc.)
       │ (Standardized Pydantic features extracted)
       ▼
Threat Intelligence Engine (threat_engine.py)
       │ (Cross-references Threat Knowledge Base)
       ▼
Hybrid Intelligence Engine (hybrid_engine.py)
       ├── Correlation Engine (correlates indicators)
       ├── Decision Engine (primary/secondary categories)
       ├── Confidence Engine (0-100 score metrics)
       ├── Severity Engine (SAFE to CRITICAL mapping)
       └── Recommendation Engine (mitigation checklist)
       │ (Generates Universal Threat Object)
       ▼
Explanation Engine (explanation_engine.py)
       │ (Compiles templated plain-English explanations)
       ▼
Report Generator (report_engine.py)
       │ (Injects scan_id, recommendations & timeline logs)
       ▼
API Response
```

### Pluggable AI Integrations

This decoupled architecture allows machine learning models (e.g., DistilBERT for NLP classifier parsing, OCR models for QR payload images, or LLMs for explanations) to be integrated smoothly without affecting the core API routers or data pipeline structures:

1. **AI Classifier Models**: Can be mounted directly inside the `feature_extractors/` subclasses to populate metrics like `sentiment_placeholder` or `urgency_score`.
2. **AI Scoring Models**: Can be mapped inside `risk_engine.py` as an additional weight vector or classification confidence offset.
3. **AI Explanations**: GenAI text generation nodes can easily override the `ExplanationEngine.generate_explanation` pipeline.

---

## Dataset Management Utility CLI (`dataset_utility.py`)

The **Dataset Management Utility** provides command-line tools to register datasets, inspect metadata, validate files, split partitions, and export cleaned samples:

### 1. Ingest, Validate & Statistics Command (`run`)
Loads, cleans, validates, and prints statistical distributions of a target dataset:
```bash
python app/ai/data_engineering/dataset_utility.py run \
  --name sample_scams \
  --file app/ai/datasets/raw/sample_scams.json \
  --category message-shield \
  --format json
```

### 2. Splitting & Exporter Command (`split`)
Shuffles, partitions, and exports Train, Validation, and Test subsets to a directory:
```bash
python app/ai/data_engineering/dataset_utility.py split \
  --name sample_scams \
  --file app/ai/datasets/raw/sample_scams.json \
  --category message-shield \
  --export-dir app/ai/datasets/exports/ \
  --format json \
  --train 0.70 --val 0.15 --test 0.15
```

---

## AI Data Engineering Pipeline (Phase 3.5)

The **AI Data Engineering Pipeline** provides a scalable layer to clean, validate, standardize, and partition raw datasets in preparation for downstream machine learning model training:

```text
Raw Datasets (CSV, JSON, Directory scans)
       │
       ▼
Dataset Loader (loader.py)
       │ (Parses tables and checks character encoding)
       ▼
Dataset Validator (validator.py)
       │ (Audits cell missing levels, duplicates & invalid labels)
       ▼
Dataset Cleaner (cleaner.py & normalizer.py)
       │ (Normalizes unicode, strips HTML, replaces URLs/emails/phones)
       ▼
Text Preprocessor (preprocessor.py)
       │ (Injects uppercase placeholders [URL]/[EMAIL], tokenizes)
       ▼
Label Mapper (label_mapper.py)
       │ (Maps target labels to 11 unified taxonomy classes)
       ▼
Dataset Splitter (splitter.py)
       │ (Applies configurable training/validation/testing split ratios)
       ▼
Dataset Exporter (exporter.py & statistics.py)
       │ (Exports splits and registers training metadata)
       ▼
Preprocessed Training Splits (train.json, val.json, test.json)
```

### 1. Dataset Lifecycle & Managers (`dataset_manager.py`)
Coordination calls are routed through the `DatasetManager` class, exposing actions to load, merge, clean, split, compute statistical parameters, and export output dataset splits with JSON catalog files.

### 2. Validation Processes
The `DatasetValidator` checks columns for missing data, duplicate entries, corrupted records, and invalid label mappings. It generates a comprehensive validation report to determine overall dataset validity before training runs.

### 3. Standard Classification Label Taxonomy
The `LabelMapper` standardizes custom labels using a unified 11-category classification taxonomy:
- `SAFE`: Verified safe contents.
- `PHISHING`: Phishing credential traps and brand spoofs.
- `INVESTMENT_SCAM`: High-yield guarantee scheme signals.
- `LOTTERY_SCAM`: Prize or package winning claims.
- `FAKE_JOB`: Advance fee job traps.
- `TELEGRAM_SCAM`: Speculative signal channels redirect handles.
- `QR_FRAUD`: Fraudulent transaction collect requests.
- `CRYPTO_SCAM`: Double giveaway and seed phrase targets.
- `BANKING_SCAM`: Banking credentials alerts.
- `ROMANCE_SCAM`: Romantic emergency money transfers.
- `UNKNOWN`: Unclassified categories.
