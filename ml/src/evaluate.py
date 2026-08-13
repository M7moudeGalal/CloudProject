import os
import json

import pandas as pd
import numpy as np

from xgboost import XGBClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    confusion_matrix,
    classification_report
)


TEST_PATH = "ml/data/test.csv"

MODEL_PATH = (
    "ml/models/xgboost_model.json"
)

METADATA_PATH = (
    "ml/models/model_metadata.json"
)


def evaluate_model():

    print("=" * 70)
    print("FINAL MODEL EVALUATION")
    print("=" * 70)

    # ---------------------------------------------------------
    # Check files
    # ---------------------------------------------------------

    if not os.path.exists(TEST_PATH):

        raise FileNotFoundError(
            f"Test dataset not found: "
            f"{TEST_PATH}"
        )

    if not os.path.exists(MODEL_PATH):

        raise FileNotFoundError(
            f"Model not found: "
            f"{MODEL_PATH}"
        )

    if not os.path.exists(METADATA_PATH):

        raise FileNotFoundError(
            f"Model metadata not found: "
            f"{METADATA_PATH}"
        )

    # ---------------------------------------------------------
    # Load test dataset
    # ---------------------------------------------------------

    print(
        f"\nLoading test set:"
        f"\n{TEST_PATH}"
    )

    test_df = pd.read_csv(
        TEST_PATH
    )

    X_test = test_df.drop(
        columns=["cancer_risk"]
    )

    y_test = test_df[
        "cancer_risk"
    ]

    print(
        f"Test samples: "
        f"{len(X_test)}"
    )

    # ---------------------------------------------------------
    # Load model
    # ---------------------------------------------------------

    print(
        f"\nLoading model:"
        f"\n{MODEL_PATH}"
    )

    model = XGBClassifier()

    model.load_model(
        MODEL_PATH
    )

    # ---------------------------------------------------------
    # Load threshold
    # ---------------------------------------------------------

    with open(
        METADATA_PATH,
        "r",
        encoding="utf-8"
    ) as file:

        metadata = json.load(
            file
        )

    threshold = metadata[
        "threshold"
    ]

    print(
        f"\nSelected threshold: "
        f"{threshold:.2f}"
    )

    # ---------------------------------------------------------
    # Predict probabilities
    # ---------------------------------------------------------

    probabilities = model.predict_proba(
        X_test
    )[:, 1]

    # ---------------------------------------------------------
    # Apply selected threshold
    # ---------------------------------------------------------

    predictions = (
        probabilities >= threshold
    ).astype(int)

    # ---------------------------------------------------------
    # Metrics
    # ---------------------------------------------------------

    accuracy = accuracy_score(
        y_test,
        predictions
    )

    precision = precision_score(
        y_test,
        predictions,
        zero_division=0
    )

    recall = recall_score(
        y_test,
        predictions,
        zero_division=0
    )

    f1 = f1_score(
        y_test,
        predictions,
        zero_division=0
    )

    auc = roc_auc_score(
        y_test,
        probabilities
    )

    cm = confusion_matrix(
        y_test,
        predictions
    )

    # ---------------------------------------------------------
    # Print results
    # ---------------------------------------------------------

    print("\n")
    print("=" * 70)
    print("FINAL RESULTS")
    print("=" * 70)

    print(
        f"\nAccuracy     : "
        f"{accuracy * 100:.2f}%"
    )

    print(
        f"Precision    : "
        f"{precision * 100:.2f}%"
    )

    print(
        f"Recall       : "
        f"{recall * 100:.2f}%"
    )

    print(
        f"F1-Score     : "
        f"{f1:.4f}"
    )

    print(
        f"ROC-AUC      : "
        f"{auc:.4f}"
    )

    # ---------------------------------------------------------
    # Confusion Matrix
    # ---------------------------------------------------------

    print("\nConfusion Matrix:")

    print(
        f"\nTrue Negative (TN): "
        f"{cm[0][0]}"
    )

    print(
        f"False Positive (FP): "
        f"{cm[0][1]}"
    )

    print(
        f"False Negative (FN): "
        f"{cm[1][0]}"
    )

    print(
        f"True Positive (TP): "
        f"{cm[1][1]}"
    )

    # ---------------------------------------------------------
    # Classification Report
    # ---------------------------------------------------------

    print("\nClassification Report:")

    print(
        classification_report(
            y_test,
            predictions,
            target_names=[
                "Low Risk (0)",
                "High Risk (1)"
            ],
            zero_division=0
        )
    )

    # ---------------------------------------------------------
    # Accuracy target
    # ---------------------------------------------------------

    print("=" * 70)

    if accuracy >= 0.90:

        print(
            "\nSUCCESS"
        )

        print(
            f"Accuracy reached "
            f"{accuracy * 100:.2f}%"
        )

        print(
            "Target of 90%+ achieved."
        )

    else:

        print(
            "\n90% accuracy was not reached."
        )

        print(
            f"Current accuracy: "
            f"{accuracy * 100:.2f}%"
        )

    print("=" * 70)


if __name__ == "__main__":
    evaluate_model()