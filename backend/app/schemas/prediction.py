from pydantic import BaseModel, Field
from typing import Optional


class PredictionInput(BaseModel):
    """
    Input schema for cancer risk prediction.
    Accepts raw patient features before one-hot encoding.
    """

    age: int = Field(
        ...,
        ge=1,
        le=120,
        description="Patient age in years"
    )

    sex: str = Field(
        ...,
        description="Patient sex: 'Male' or 'Female'"
    )

    bmi: float = Field(
        ...,
        ge=10.0,
        le=60.0,
        description="Body Mass Index"
    )

    family_history_cancer: int = Field(
        ...,
        ge=0,
        le=1,
        description="Family history of cancer (0=No, 1=Yes)"
    )

    smoking_status: str = Field(
        ...,
        description="Smoking status: 'Never', 'Former', or 'Current'"
    )

    smoking_pack_years: float = Field(
        ...,
        ge=0.0,
        description="Smoking pack-years"
    )

    alcohol_units_per_week: float = Field(
        ...,
        ge=0.0,
        description="Alcohol consumption in units per week"
    )

    physical_activity_hours_per_week: float = Field(
        ...,
        ge=0.0,
        description="Physical activity hours per week"
    )

    diet_quality_score: float = Field(
        ...,
        ge=0.0,
        le=10.0,
        description="Diet quality score (0-10)"
    )

    diabetes: int = Field(
        ...,
        ge=0,
        le=1,
        description="Has diabetes (0=No, 1=Yes)"
    )

    chronic_inflammation: int = Field(
        ...,
        ge=0,
        le=1,
        description="Has chronic inflammation (0=No, 1=Yes)"
    )

    immune_suppression: int = Field(
        ...,
        ge=0,
        le=1,
        description="Has immune suppression (0=No, 1=Yes)"
    )

    air_pollution_exposure: float = Field(
        ...,
        ge=0.0,
        description="Air pollution exposure level"
    )

    occupational_carcinogen_exposure: int = Field(
        ...,
        ge=0,
        le=1,
        description="Occupational carcinogen exposure (0=No, 1=Yes)"
    )

    radiation_exposure: int = Field(
        ...,
        ge=0,
        le=1,
        description="Radiation exposure (0=No, 1=Yes)"
    )

    class Config:
        json_schema_extra = {
            "example": {
                "age": 55,
                "sex": "Male",
                "bmi": 27.5,
                "family_history_cancer": 1,
                "smoking_status": "Former",
                "smoking_pack_years": 15.0,
                "alcohol_units_per_week": 8.0,
                "physical_activity_hours_per_week": 2.5,
                "diet_quality_score": 4.0,
                "diabetes": 0,
                "chronic_inflammation": 1,
                "immune_suppression": 0,
                "air_pollution_exposure": 5.5,
                "occupational_carcinogen_exposure": 1,
                "radiation_exposure": 0
            }
        }


class PredictionOutput(BaseModel):
    """
    Output schema for cancer risk prediction response.
    """

    prediction: int = Field(
        ...,
        description="Predicted cancer risk: 0 (Low Risk) or 1 (High Risk)"
    )

    risk_label: str = Field(
        ...,
        description="Human-readable risk label"
    )

    probability: float = Field(
        ...,
        description="Probability of cancer risk (0.0 to 1.0)"
    )

    threshold: float = Field(
        ...,
        description="Classification threshold used"
    )

    class Config:
        json_schema_extra = {
            "example": {
                "prediction": 1,
                "risk_label": "High Risk",
                "probability": 0.72,
                "threshold": 0.49
            }
        }


class HealthCheckResponse(BaseModel):
    """
    Health check response schema.
    """

    status: str = Field(
        ...,
        description="API health status"
    )

    model_loaded: bool = Field(
        ...,
        description="Whether the XGBoost model is loaded"
    )

    api_version: str = Field(
        ...,
        description="API version"
    )
