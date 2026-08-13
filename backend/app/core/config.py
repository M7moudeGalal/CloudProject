import os
from pathlib import Path


# -------------------------------------------------------
# Project root is two levels up from this file:
#   backend/app/core/config.py -> project root
# -------------------------------------------------------

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent.parent

# -------------------------------------------------------
# ML Model paths
# -------------------------------------------------------

MODEL_PATH = str(
    PROJECT_ROOT / "ml" / "models" / "xgboost_model.json"
)

METADATA_PATH = str(
    PROJECT_ROOT / "ml" / "models" / "model_metadata.json"
)

FEATURE_NAMES_PATH = str(
    PROJECT_ROOT / "ml" / "data" / "feature_names.txt"
)

# -------------------------------------------------------
# API settings
# -------------------------------------------------------

API_TITLE = "Cancer Risk Prediction API"
API_VERSION = "1.0.0"
API_DESCRIPTION = (
    "A RESTful API that predicts cancer risk using a trained "
    "XGBoost model. Accepts patient health features and returns "
    "a risk prediction (0 = Low Risk, 1 = High Risk) with "
    "probability score."
)

HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))
