from fastapi import APIRouter, HTTPException

from backend.app.schemas.prediction import (
    PredictionInput,
    PredictionOutput,
    HealthCheckResponse
)

from backend.app.services.prediction_service import (
    PredictionService
)

from backend.app.core.config import API_VERSION


# -------------------------------------------------------
# Initialize router and prediction service
# -------------------------------------------------------

router = APIRouter()

prediction_service = PredictionService()


# -------------------------------------------------------
# Health Check Endpoint
# -------------------------------------------------------

@router.get(
    "/health",
    response_model=HealthCheckResponse,
    summary="Health Check",
    description="Check API health and model loading status."
)
def health_check():
    """
    Returns the current health status of the API
    and whether the XGBoost model is loaded.
    """

    return HealthCheckResponse(
        status="healthy",
        model_loaded=prediction_service.is_model_loaded(),
        api_version=API_VERSION
    )


# -------------------------------------------------------
# Prediction Endpoint
# -------------------------------------------------------

@router.post(
    "/predict",
    response_model=PredictionOutput,
    summary="Predict Cancer Risk",
    description=(
        "Submit patient health features to receive a cancer "
        "risk prediction. Returns the predicted class "
        "(0=Low Risk, 1=High Risk), probability score, and "
        "the classification threshold used."
    )
)
def predict_cancer_risk(input_data: PredictionInput):
    """
    Accepts patient features and returns cancer risk prediction.
    """

    try:
        result = prediction_service.predict(
            input_data.model_dump()
        )

        return PredictionOutput(**result)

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
            detail=f"Prediction failed: {str(e)}"
        )
