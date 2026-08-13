import json
import numpy as np
import pandas as pd
from xgboost import XGBClassifier

from backend.app.core.config import (
    MODEL_PATH,
    METADATA_PATH,
    FEATURE_NAMES_PATH
)


class PredictionService:
    """
    Service that loads the trained XGBoost model and provides
    cancer risk predictions. Handles feature encoding to match
    the one-hot encoded format the model was trained on.
    """

    def __init__(self):
        self.model = None
        self.threshold = 0.50
        self.feature_names = []
        self._load_model()

    def _load_model(self):
        """
        Load the trained XGBoost model, metadata (threshold),
        and feature names from disk.
        """

        # Load model
        print(f"Loading XGBoost model from: {MODEL_PATH}")
        self.model = XGBClassifier()
        self.model.load_model(MODEL_PATH)
        print("Model loaded successfully.")

        # Load metadata (threshold)
        print(f"Loading model metadata from: {METADATA_PATH}")
        with open(METADATA_PATH, "r", encoding="utf-8") as f:
            metadata = json.load(f)

        self.threshold = metadata.get("threshold", 0.50)
        print(f"Classification threshold: {self.threshold}")

        # Load feature names
        print(f"Loading feature names from: {FEATURE_NAMES_PATH}")
        with open(FEATURE_NAMES_PATH, "r", encoding="utf-8") as f:
            self.feature_names = [
                line.strip()
                for line in f.readlines()
                if line.strip()
            ]

        print(f"Features loaded: {len(self.feature_names)}")

    def is_model_loaded(self) -> bool:
        """Check if the model is loaded and ready."""
        return self.model is not None

    def _encode_features(self, input_data: dict) -> pd.DataFrame:
        """
        Convert raw input features into the one-hot encoded
        format that matches the trained model's feature set.

        The preprocessing used pd.get_dummies on 'sex' and
        'smoking_status', producing columns like:
            sex_Female, sex_Male,
            smoking_status_Current, smoking_status_Former,
            smoking_status_Never
        """

        # Start with numeric features
        row = {
            "age": input_data["age"],
            "bmi": input_data["bmi"],
            "family_history_cancer": input_data["family_history_cancer"],
            "smoking_pack_years": input_data["smoking_pack_years"],
            "alcohol_units_per_week": input_data["alcohol_units_per_week"],
            "physical_activity_hours_per_week": input_data["physical_activity_hours_per_week"],
            "diet_quality_score": input_data["diet_quality_score"],
            "diabetes": input_data["diabetes"],
            "chronic_inflammation": input_data["chronic_inflammation"],
            "immune_suppression": input_data["immune_suppression"],
            "air_pollution_exposure": input_data["air_pollution_exposure"],
            "occupational_carcinogen_exposure": input_data["occupational_carcinogen_exposure"],
            "radiation_exposure": input_data["radiation_exposure"],
        }

        # One-hot encode sex
        sex = input_data["sex"]
        row["sex_Female"] = 1 if sex == "Female" else 0
        row["sex_Male"] = 1 if sex == "Male" else 0

        # One-hot encode smoking_status
        smoking = input_data["smoking_status"]
        row["smoking_status_Current"] = 1 if smoking == "Current" else 0
        row["smoking_status_Former"] = 1 if smoking == "Former" else 0
        row["smoking_status_Never"] = 1 if smoking == "Never" else 0

        # Create DataFrame with correct column order
        df = pd.DataFrame([row], columns=self.feature_names)

        return df

    def predict(self, input_data: dict) -> dict:
        """
        Make a cancer risk prediction for the given patient data.

        Returns dict with:
            - prediction: 0 or 1
            - risk_label: 'Low Risk' or 'High Risk'
            - probability: float
            - threshold: float
        """

        if not self.is_model_loaded():
            raise RuntimeError("Model is not loaded")

        # Validate categorical inputs
        valid_sex = ["Male", "Female"]
        valid_smoking = ["Never", "Former", "Current"]

        if input_data["sex"] not in valid_sex:
            raise ValueError(
                f"Invalid sex value: '{input_data['sex']}'. "
                f"Must be one of {valid_sex}"
            )

        if input_data["smoking_status"] not in valid_smoking:
            raise ValueError(
                f"Invalid smoking_status value: '{input_data['smoking_status']}'. "
                f"Must be one of {valid_smoking}"
            )

        # Encode features
        features_df = self._encode_features(input_data)

        # Get probability
        probability = float(
            self.model.predict_proba(features_df)[0][1]
        )

        # Apply threshold
        prediction = 1 if probability >= self.threshold else 0
        risk_label = "High Risk" if prediction == 1 else "Low Risk"

        return {
            "prediction": prediction,
            "risk_label": risk_label,
            "probability": round(probability, 4),
            "threshold": self.threshold
        }
