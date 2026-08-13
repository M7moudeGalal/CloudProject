from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.api.prediction import router as prediction_router
from backend.app.api.simulation import router as simulation_router
from backend.app.core.config import (
    API_TITLE,
    API_VERSION,
    API_DESCRIPTION
)


# -------------------------------------------------------
# Create FastAPI application
# -------------------------------------------------------

app = FastAPI(
    title=API_TITLE,
    version=API_VERSION,
    description=API_DESCRIPTION
)


# -------------------------------------------------------
# CORS middleware (allow frontend to connect)
# -------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://staging.d2t2v5jks5who.amplifyapp.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -------------------------------------------------------
# Include API routes
# -------------------------------------------------------

app.include_router(
    prediction_router,
    prefix="/api/v1",
    tags=["Prediction"]
)

app.include_router(
    simulation_router,
    tags=["Simulation"]
)


# -------------------------------------------------------
# Root endpoint
# -------------------------------------------------------

@app.get("/", tags=["Root"])
def root():
    """
    Root endpoint - API information.
    """

    return {
        "name": API_TITLE,
        "version": API_VERSION,
        "docs": "/docs",
        "health": "/api/v1/health",
        "predict": "/api/v1/predict",
        "simulate": "/simulate"
    }

@app.options("/{rest_of_path:path}", include_in_schema=False)
async def preflight_handler(rest_of_path: str, response: __import__("fastapi").Response):
    response.headers["Access-Control-Allow-Methods"] = "POST, GET, OPTIONS, PUT, DELETE"
    response.headers["Access-Control-Allow-Headers"] = "Authorization, Content-Type, Accept"
    return "OK"
