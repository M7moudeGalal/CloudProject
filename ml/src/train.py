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
    roc_auc_score
)


RANDOM_STATE = 42

DATA_DIR = "ml/data"
MODEL_DIR = "ml/models"


def load_data():

    train_path = os.path.join(
        DATA_DIR,
        "train.csv"
    )

    validation_path = os.path.join(
        DATA_DIR,
        "validation.csv"
    )

    if not os.path.exists(train_path):
        raise FileNotFoundError(
            f"Train dataset not found: {train_path}"
        )

    if not os.path.exists(validation_path):
        raise FileNotFoundError(
            f"Validation dataset not found: {validation_path}"
        )

    train_df = pd.read_csv(train_path)
    validation_df = pd.read_csv(validation_path)

    X_train = train_df.drop(
        columns=["cancer_risk"]
    )

    y_train = train_df["cancer_risk"]

    X_val = validation_df.drop(
        columns=["cancer_risk"]
    )

    y_val = validation_df["cancer_risk"]

    return (
        X_train,
        y_train,
        X_val,
        y_val
    )


def calculate_metrics(
    y_true,
    probabilities,
    threshold
):

    predictions = (
        probabilities >= threshold
    ).astype(int)

    accuracy = accuracy_score(
        y_true,
        predictions
    )

    precision = precision_score(
        y_true,
        predictions,
        zero_division=0
    )

    recall = recall_score(
        y_true,
        predictions,
        zero_division=0
    )

    f1 = f1_score(
        y_true,
        predictions,
        zero_division=0
    )

    return {
        "accuracy": accuracy,
        "precision": precision,
        "recall": recall,
        "f1": f1
    }


def find_best_threshold(
    y_true,
    probabilities
):

    best_threshold = 0.50
    best_metrics = None

    thresholds = np.arange(
        0.10,
        0.91,
        0.01
    )

    for threshold in thresholds:

        metrics = calculate_metrics(
            y_true,
            probabilities,
            threshold
        )

        if (
            best_metrics is None
            or metrics["accuracy"]
            > best_metrics["accuracy"]
        ):

            best_threshold = float(
                threshold
            )

            best_metrics = metrics

    return (
        best_threshold,
        best_metrics
    )


def train_model():

    print("=" * 70)
    print("XGBOOST TRAINING + HYPERPARAMETER SEARCH")
    print("=" * 70)

    # ---------------------------------------------------------
    # Load data
    # ---------------------------------------------------------

    (
        X_train,
        y_train,
        X_val,
        y_val
    ) = load_data()

    print("\nData loaded.")

    print(
        f"Training samples   : {len(X_train)}"
    )

    print(
        f"Validation samples : {len(X_val)}"
    )

    print(
        f"Number of features : {X_train.shape[1]}"
    )

    # ---------------------------------------------------------
    # Class distribution
    # ---------------------------------------------------------

    negative_count = (
        y_train == 0
    ).sum()

    positive_count = (
        y_train == 1
    ).sum()

    calculated_weight = (
        negative_count /
        positive_count
    )

    print("\nClass distribution:")

    print(
        f"Negative: {negative_count}"
    )

    print(
        f"Positive: {positive_count}"
    )

    print(
        f"Calculated class weight: "
        f"{calculated_weight:.4f}"
    )

    # ---------------------------------------------------------
    # Models to test
    # ---------------------------------------------------------

    experiments = [

        {
            "name": "xgb_1",
            "n_estimators": 300,
            "learning_rate": 0.05,
            "max_depth": 4,
            "min_child_weight": 1,
            "subsample": 0.8,
            "colsample_bytree": 0.8
        },

        {
            "name": "xgb_2",
            "n_estimators": 500,
            "learning_rate": 0.03,
            "max_depth": 4,
            "min_child_weight": 1,
            "subsample": 0.9,
            "colsample_bytree": 0.9
        },

        {
            "name": "xgb_3",
            "n_estimators": 500,
            "learning_rate": 0.05,
            "max_depth": 5,
            "min_child_weight": 1,
            "subsample": 0.8,
            "colsample_bytree": 0.8
        },

        {
            "name": "xgb_4",
            "n_estimators": 700,
            "learning_rate": 0.03,
            "max_depth": 5,
            "min_child_weight": 3,
            "subsample": 0.9,
            "colsample_bytree": 0.9
        },

        {
            "name": "xgb_5",
            "n_estimators": 500,
            "learning_rate": 0.05,
            "max_depth": 6,
            "min_child_weight": 3,
            "subsample": 0.8,
            "colsample_bytree": 0.8
        },

        {
            "name": "xgb_6",
            "n_estimators": 700,
            "learning_rate": 0.03,
            "max_depth": 6,
            "min_child_weight": 5,
            "subsample": 0.9,
            "colsample_bytree": 0.9
        }

    ]

    results = []

    best_model = None
    best_score = -1
    best_config = None
    best_threshold = 0.50
    best_metrics = None

    # ---------------------------------------------------------
    # Train experiments
    # ---------------------------------------------------------

    for experiment in experiments:

        print("\n")
        print("=" * 70)

        print(
            f"Training: "
            f"{experiment['name']}"
        )

        print("=" * 70)

        model = XGBClassifier(

            n_estimators=experiment[
                "n_estimators"
            ],

            learning_rate=experiment[
                "learning_rate"
            ],

            max_depth=experiment[
                "max_depth"
            ],

            min_child_weight=experiment[
                "min_child_weight"
            ],

            subsample=experiment[
                "subsample"
            ],

            colsample_bytree=experiment[
                "colsample_bytree"
            ],

            # Start WITHOUT class weighting
            # because our primary target is accuracy.
            scale_pos_weight=1,

            objective="binary:logistic",

            eval_metric="logloss",

            random_state=RANDOM_STATE,

            n_jobs=-1,

            early_stopping_rounds=40
        )

        model.fit(

            X_train,
            y_train,

            eval_set=[
                (X_val, y_val)
            ],

            verbose=False
        )

        # -----------------------------------------------------
        # Validation probabilities
        # -----------------------------------------------------

        probabilities = model.predict_proba(
            X_val
        )[:, 1]

        auc = roc_auc_score(
            y_val,
            probabilities
        )

        # -----------------------------------------------------
        # Find best threshold
        # -----------------------------------------------------

        (
            threshold,
            metrics
        ) = find_best_threshold(
            y_val,
            probabilities
        )

        result = {

            "model": experiment["name"],

            "accuracy": metrics[
                "accuracy"
            ],

            "precision": metrics[
                "precision"
            ],

            "recall": metrics[
                "recall"
            ],

            "f1": metrics[
                "f1"
            ],

            "roc_auc": auc,

            "threshold": threshold
        }

        results.append(result)

        print(
            f"\nAccuracy : "
            f"{metrics['accuracy'] * 100:.2f}%"
        )

        print(
            f"Precision: "
            f"{metrics['precision'] * 100:.2f}%"
        )

        print(
            f"Recall   : "
            f"{metrics['recall'] * 100:.2f}%"
        )

        print(
            f"F1       : "
            f"{metrics['f1']:.4f}"
        )

        print(
            f"ROC-AUC  : "
            f"{auc:.4f}"
        )

        print(
            f"Threshold: "
            f"{threshold:.2f}"
        )

        # -----------------------------------------------------
        # Select best model based on validation accuracy
        # -----------------------------------------------------

        if metrics["accuracy"] > best_score:

            best_score = (
                metrics["accuracy"]
            )

            best_model = model

            best_config = experiment

            best_threshold = threshold

            best_metrics = metrics

    # ---------------------------------------------------------
    # Save best model
    # ---------------------------------------------------------

    os.makedirs(
        MODEL_DIR,
        exist_ok=True
    )

    model_path = os.path.join(
        MODEL_DIR,
        "xgboost_model.json"
    )

    best_model.save_model(
        model_path
    )

    # ---------------------------------------------------------
    # Save configuration
    # ---------------------------------------------------------

    metadata = {

        "threshold": best_threshold,

        "validation_metrics": {

            "accuracy":
                best_metrics["accuracy"],

            "precision":
                best_metrics["precision"],

            "recall":
                best_metrics["recall"],

            "f1":
                best_metrics["f1"]
        },

        "hyperparameters":
            best_config
    }

    metadata_path = os.path.join(
        MODEL_DIR,
        "model_metadata.json"
    )

    with open(
        metadata_path,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            metadata,
            file,
            indent=4
        )

    # ---------------------------------------------------------
    # Save experiment results
    # ---------------------------------------------------------

    results_df = pd.DataFrame(
        results
    )

    results_path = os.path.join(
        MODEL_DIR,
        "training_results.csv"
    )

    results_df.to_csv(
        results_path,
        index=False
    )

    # ---------------------------------------------------------
    # Final output
    # ---------------------------------------------------------

    print("\n")
    print("=" * 70)
    print("BEST MODEL")
    print("=" * 70)

    print(
        f"Model     : "
        f"{best_config['name']}"
    )

    print(
        f"Accuracy  : "
        f"{best_metrics['accuracy'] * 100:.2f}%"
    )

    print(
        f"Precision : "
        f"{best_metrics['precision'] * 100:.2f}%"
    )

    print(
        f"Recall    : "
        f"{best_metrics['recall'] * 100:.2f}%"
    )

    print(
        f"F1        : "
        f"{best_metrics['f1']:.4f}"
    )

    print(
        f"Threshold : "
        f"{best_threshold:.2f}"
    )

    print(
        f"\nModel saved to:"
        f"\n{model_path}"
    )

    print(
        f"\nMetadata saved to:"
        f"\n{metadata_path}"
    )

    print(
        f"\nResults saved to:"
        f"\n{results_path}"
    )


if __name__ == "__main__":
    train_model()