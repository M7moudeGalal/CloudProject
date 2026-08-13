from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, Union

from backend.app.services.prediction_service import PredictionService


router = APIRouter()

# Prediction service instance
simulation_service = PredictionService()


# -------------------------------------------------------
# Frontend form schema matching all 15 XGBoost features
# -------------------------------------------------------

class SimulationInput(BaseModel):
    age: int = Field(..., ge=1, le=120, description="Age in years")
    sex: str = Field(..., description="'Female' or 'Male'")
    bmi: float = Field(..., ge=10.0, le=60.0, description="Body Mass Index")
    family_history_cancer: Union[int, str] = Field(..., description="0 = No, 1 = Yes")

    smoking_status: str = Field(..., description="'Never', 'Former', or 'Current'")
    smoking_pack_years: float = Field(0.0, ge=0.0, description="Smoking pack years")
    alcohol_units_per_week: float = Field(0.0, ge=0.0, description="Alcohol units per week")
    physical_activity_hours_per_week: float = Field(0.0, ge=0.0, description="Physical activity hours per week")
    diet_quality_score: float = Field(5.0, ge=0.0, le=10.0, description="Diet quality score (0-10)")

    diabetes: Union[int, str] = Field(0, description="0 = No, 1 = Yes")
    chronic_inflammation: Union[int, str] = Field(0, description="0 = No, 1 = Yes")
    immune_suppression: Union[int, str] = Field(0, description="0 = No, 1 = Yes")

    air_pollution_exposure: float = Field(4.5, ge=0.0, le=10.0, description="Air pollution exposure score (0-10)")
    occupational_carcinogen_exposure: Union[int, str] = Field(0, description="0 = No, 1 = Yes")
    radiation_exposure: Union[int, str] = Field(0, description="0 = No, 1 = Yes")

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


class SimulationOutput(BaseModel):
    result: str = Field(..., description="Risk label: 'Low Risk' or 'High Risk'")
    score: float = Field(..., description="Risk score 0-100")


# -------------------------------------------------------
# /simulate endpoint
# -------------------------------------------------------

@router.post(
    "/simulate",
    response_model=SimulationOutput,
    summary="Run Cancer Risk Simulation",
    description=(
        "Accepts 15 exact clinical features from frontend, "
        "runs XGBoost prediction, and returns a result label "
        "and 0-100 risk score."
    )
)
def simulate(input_data: SimulationInput):
    """
    Simulate endpoint: receives full 15 features matching the model exactly.
    """

    try:
        # Helper to convert binary fields
        def to_binary(val: Union[int, str]) -> int:
            if str(val).lower() in ["1", "true", "yes", "female", "male"]:
                try:
                    return int(val)
                except ValueError:
                    return 1 if str(val).lower() in ["yes", "true"] else 0
            return 0 if str(val).lower() in ["0", "false", "no"] else int(val)

        # Capitalize sex & smoking_status if lowercase sent
        sex_val = str(input_data.sex).capitalize()
        smoking_val = str(input_data.smoking_status).capitalize()

        model_input = {
            "age": input_data.age,
            "sex": sex_val,
            "bmi": input_data.bmi,
            "family_history_cancer": to_binary(input_data.family_history_cancer),
            "smoking_status": smoking_val,
            "smoking_pack_years": input_data.smoking_pack_years,
            "alcohol_units_per_week": input_data.alcohol_units_per_week,
            "physical_activity_hours_per_week": input_data.physical_activity_hours_per_week,
            "diet_quality_score": input_data.diet_quality_score,
            "diabetes": to_binary(input_data.diabetes),
            "chronic_inflammation": to_binary(input_data.chronic_inflammation),
            "immune_suppression": to_binary(input_data.immune_suppression),
            "air_pollution_exposure": input_data.air_pollution_exposure,
            "occupational_carcinogen_exposure": to_binary(input_data.occupational_carcinogen_exposure),
            "radiation_exposure": to_binary(input_data.radiation_exposure),
        }

        # Run prediction via service
        prediction = simulation_service.predict(model_input)

        risk_label = prediction["risk_label"]
        probability = prediction["probability"]
        score = round(probability * 100, 1)

        return SimulationOutput(
            result=risk_label,
            score=score
        )

    except ValueError as e:
        raise HTTPException(
            status_code=422,
            detail=str(e)
        )

    except RuntimeError as e:
        raise HTTPException(
            status_code=503,
            detail=str(e)
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Simulation failed: {str(e)}"
        )
