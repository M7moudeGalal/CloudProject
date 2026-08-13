# =============================================================
# Stage 1: Builder — install all Python dependencies here
# =============================================================
FROM python:3.11-slim AS builder

WORKDIR /build

# Copy requirements
COPY backend/requirements.txt ./requirements.txt

# Copy pre-downloaded wheels (used only as a build cache)
COPY wheels/ ./wheels/
COPY xgboost-3.2.0-py3-none-manylinux_2_28_x86_64.whl ./xgboost-3.2.0-py3-none-manylinux_2_28_x86_64.whl

# Install all dependencies into the system Python (builder-only stage).
# 1) Install large packages from local wheels first (no-deps, no-index).
# 2) Install remaining deps from PyPI via requirements.txt.
# 3) Install XGBoost CPU-only from the local wheel (no-deps skips nvidia-nccl-cu12).
RUN sed -i '/xgboost/d' requirements.txt && \
    pip install --no-cache-dir --no-index --no-deps --find-links=./wheels \
        pydantic_core numpy scipy pandas scikit_learn && \
    pip install --no-cache-dir --timeout=300 --retries=3 -r requirements.txt && \
    pip install --no-cache-dir --no-deps ./xgboost-3.2.0-py3-none-manylinux_2_28_x86_64.whl

# =============================================================
# Stage 2: Runtime — lean final image
# =============================================================
FROM python:3.11-slim

WORKDIR /app

# Copy installed Python packages from builder (site-packages + scripts)
COPY --from=builder /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=builder /usr/local/bin /usr/local/bin

# Copy backend application code
COPY backend/ ./backend/

# Copy ML model artifacts
COPY ml/models/xgboost_model.json ./ml/models/xgboost_model.json
COPY ml/models/model_metadata.json ./ml/models/model_metadata.json
COPY ml/data/feature_names.txt ./ml/data/feature_names.txt

# Expose port
EXPOSE 8000

# Run the FastAPI application
CMD ["uvicorn", "backend.app.main:app", "--host", "0.0.0.0", "--port", "8000"]
