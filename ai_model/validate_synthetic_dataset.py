import pandas as pd

df = pd.read_csv("final_foodshare_recommendation.csv")

print("Synthetic FoodShare Dataset Validation")
print("--------------------------------------")

missing_values = df.isnull().sum().sum()
duplicate_records = df.duplicated().sum()

distance_valid = (df["distance_km"] >= 0).all()
quantity_valid = (df["quantity"] > 0).all()

# Clean availability values
availability_values = (
    df["availability_status"]
    .astype(str)
    .str.strip()
    .str.lower()
    .str.replace("_", " ")
    .unique()
)

print("\nAvailability values found:")
print(availability_values)

availability_valid = all(
    value in [
        "available",
        "claimed",
        "reserved"
    ]
    for value in availability_values
)

urgency_valid = df["urgency_score"].notnull().all()

recommendation_values = (
    df["recommendation_status"]
    .astype(str)
    .str.strip()
    .str.lower()
    .str.replace("_", " ")
    .unique()
)

recommendation_valid = all(
    value in ["recommended", "pending", "not recommended"]
    for value in recommendation_values
)

results = {
    "Missing Values": missing_values,
    "Duplicate Records": duplicate_records,
    "Distance Range Validation": "Passed" if distance_valid else "Failed",
    "Quantity Validation": "Passed" if quantity_valid else "Failed",
    "Availability Status Validation": "Passed" if availability_valid else "Failed",
    "Urgency Score Validation": "Passed" if urgency_valid else "Failed",
    "Recommendation Status Validation": "Passed" if recommendation_valid else "Failed"
}

validation_df = pd.DataFrame(
    list(results.items()),
    columns=["Validation Check", "Result"]
)

print("\nValidation Results:")
print(validation_df)

validation_df.to_csv("synthetic_dataset_validation_results.csv", index=False)

print("\nFile generated:")
print("synthetic_dataset_validation_results.csv")