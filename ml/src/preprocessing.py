import os
import pandas as pd

from sklearn.model_selection import train_test_split


RANDOM_STATE = 42

RAW_DATA_PATH = "global_cancer_risk_ml_ready_100k.csv"
OUTPUT_DIR = "ml/data"


def preprocess_data(
    raw_data_path=RAW_DATA_PATH,
    output_dir=OUTPUT_DIR
):
    print("=" * 60)
    print("PREPROCESSING DATA")
    print("=" * 60)

    # ---------------------------------------------------------
    # 1. Load dataset
    # ---------------------------------------------------------
    print(f"\nLoading dataset from: {raw_data_path}")

    if not os.path.exists(raw_data_path):
        raise FileNotFoundError(
            f"Dataset not found: {raw_data_path}"
        )

    df = pd.read_csv(raw_data_path)

    print(f"Dataset shape: {df.shape}")

    # ---------------------------------------------------------
    # 2. Basic validation
    # ---------------------------------------------------------
    required_columns = [
        "age",
        "sex",
        "bmi",
        "family_history_cancer",
        "smoking_status",
        "smoking_pack_years",
        "alcohol_units_per_week",
        "physical_activity_hours_per_week",
        "diet_quality_score",
        "diabetes",
        "chronic_inflammation",
        "immune_suppression",
        "air_pollution_exposure",
        "occupational_carcinogen_exposure",
        "radiation_exposure",
        "cancer_risk"
    ]

    missing_columns = [
        column
        for column in required_columns
        if column not in df.columns
    ]

    if missing_columns:
        raise ValueError(
            f"Missing columns: {missing_columns}"
        )

    # Check missing values
    missing_values = df.isnull().sum().sum()

    if missing_values > 0:
        raise ValueError(
            f"Dataset contains {missing_values} missing values."
        )

    print("Dataset validation passed.")

    # ---------------------------------------------------------
    # 3. Separate features and target
    # ---------------------------------------------------------
    X = df.drop(columns=["cancer_risk"])
    y = df["cancer_risk"]

    print(f"\nFeatures shape: {X.shape}")
    print(f"Target shape: {y.shape}")

    print("\nTarget distribution:")
    print(y.value_counts())
    print(y.value_counts(normalize=True))

    # ---------------------------------------------------------
    # 4. One-Hot Encode categorical variables
    # ---------------------------------------------------------
    categorical_columns = [
        "sex",
        "smoking_status"
    ]

    print("\nEncoding categorical variables...")

    X = pd.get_dummies(
        X,
        columns=categorical_columns,
        dtype=int
    )

    print(f"Features after encoding: {X.shape}")

    # ---------------------------------------------------------
    # 5. Train / Validation / Test split
    #
    # 70% Train
    # 15% Validation
    # 15% Test
    # ---------------------------------------------------------
    X_train, X_temp, y_train, y_temp = train_test_split(
        X,
        y,
        test_size=0.30,
        random_state=RANDOM_STATE,
        stratify=y
    )

    X_val, X_test, y_val, y_test = train_test_split(
        X_temp,
        y_temp,
        test_size=0.50,
        random_state=RANDOM_STATE,
        stratify=y_temp
    )

    print("\nDataset split:")
    print(f"Train      : {X_train.shape}")
    print(f"Validation : {X_val.shape}")
    print(f"Test       : {X_test.shape}")

    # ---------------------------------------------------------
    # 6. Rebuild complete datasets
    # ---------------------------------------------------------
    train_df = X_train.copy()
    train_df["cancer_risk"] = y_train.values

    validation_df = X_val.copy()
    validation_df["cancer_risk"] = y_val.values

    test_df = X_test.copy()
    test_df["cancer_risk"] = y_test.values

    # ---------------------------------------------------------
    # 7. Create output directory
    # ---------------------------------------------------------
    os.makedirs(output_dir, exist_ok=True)

    # ---------------------------------------------------------
    # 8. Save datasets
    # ---------------------------------------------------------
    train_path = os.path.join(
        output_dir,
        "train.csv"
    )

    validation_path = os.path.join(
        output_dir,
        "validation.csv"
    )

    test_path = os.path.join(
        output_dir,
        "test.csv"
    )

    train_df.to_csv(
        train_path,
        index=False
    )

    validation_df.to_csv(
        validation_path,
        index=False
    )

    test_df.to_csv(
        test_path,
        index=False
    )

    # ---------------------------------------------------------
    # 9. Save feature names
    # ---------------------------------------------------------
    feature_names_path = os.path.join(
        output_dir,
        "feature_names.txt"
    )

    with open(
        feature_names_path,
        "w",
        encoding="utf-8"
    ) as file:

        for feature in X_train.columns:
            file.write(feature + "\n")

    # ---------------------------------------------------------
    # 10. Final output
    # ---------------------------------------------------------
    print("\nFiles created successfully:")

    print(f"Train      : {train_path}")
    print(f"Validation : {validation_path}")
    print(f"Test       : {test_path}")
    print(f"Features   : {feature_names_path}")

    print("\nPreprocessing completed successfully.")


if __name__ == "__main__":
    preprocess_data()