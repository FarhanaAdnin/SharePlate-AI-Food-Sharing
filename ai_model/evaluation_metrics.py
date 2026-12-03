import pandas as pd
import numpy as np
from sklearn.metrics import mean_squared_error, mean_absolute_error

# =========================
# Load files
# =========================
foodcom = pd.read_csv("preprocessed_foodcom_dataset.csv")
cf = pd.read_csv("cf_results.csv")
cbf = pd.read_csv("cbf_results.csv")
hybrid = pd.read_csv("hybrid_scores.csv")

K = 10

# =========================
# Check required columns
# =========================
required_foodcom = {"recipe_id", "rating"}
required_cf = {"recipe_id", "cf_score"}
required_cbf = {"recipe_id", "cbf_score"}
required_hybrid = {"recipe_id", "hybrid_score"}

if not required_foodcom.issubset(foodcom.columns):
    raise ValueError(f"foodcom missing columns: {required_foodcom - set(foodcom.columns)}")

if not required_cf.issubset(cf.columns):
    raise ValueError(f"cf_results missing columns: {required_cf - set(cf.columns)}")

if not required_cbf.issubset(cbf.columns):
    raise ValueError(f"cbf_results missing columns: {required_cbf - set(cbf.columns)}")

if not required_hybrid.issubset(hybrid.columns):
    raise ValueError(f"hybrid_scores missing columns: {required_hybrid - set(hybrid.columns)}")

# =========================
# Relevant items
# Relevant = recipes rated 4 or 5
# Only evaluate items that appear in recommendation outputs
# =========================
all_recommended_items = (
    set(cf["recipe_id"]) |
    set(cbf["recipe_id"]) |
    set(hybrid["recipe_id"])
)

relevant_items = set(
    foodcom[
        (foodcom["rating"] >= 4) &
        (foodcom["recipe_id"].isin(all_recommended_items))
    ]["recipe_id"].unique()
)

if len(relevant_items) == 0:
    raise ValueError(
        "No relevant items found. Check whether recipe_id matches across files."
    )

# =========================
# Metric functions
# =========================
def precision_at_k(recommended, relevant, k=10):
    recommended_k = recommended[:k]
    return len(set(recommended_k) & relevant) / k


def recall_at_k(recommended, relevant, k=10):
    recommended_k = recommended[:k]
    return len(set(recommended_k) & relevant) / len(relevant)


def f1_score(precision, recall):
    if precision + recall == 0:
        return 0
    return 2 * precision * recall / (precision + recall)


# =========================
# Get ranked recommendations
# =========================
cf_rec = (
    cf.sort_values("cf_score", ascending=False)["recipe_id"]
    .drop_duplicates()
    .tolist()
)

cbf_rec = (
    cbf.sort_values("cbf_score", ascending=False)["recipe_id"]
    .drop_duplicates()
    .tolist()
)

hybrid_rec = (
    hybrid.sort_values("hybrid_score", ascending=False)["recipe_id"]
    .drop_duplicates()
    .tolist()
)

# =========================
# Precision@10, Recall@10, F1@10
# =========================
metric_results = []

for method_name, recommendations in [
    ("CF", cf_rec),
    ("CBF", cbf_rec),
    ("Hybrid", hybrid_rec)
]:
    precision = precision_at_k(recommendations, relevant_items, K)
    recall = recall_at_k(recommendations, relevant_items, K)
    f1 = f1_score(precision, recall)

    metric_results.append([
        method_name,
        round(precision, 4),
        round(recall, 4),
        round(f1, 4)
    ])

eval_df = pd.DataFrame(
    metric_results,
    columns=["Method", "Precision@10", "Recall@10", "F1@10"]
)

print("\nRecommendation Metrics")
print(eval_df)

eval_df.to_csv("recommendation_metrics.csv", index=False)

# =========================
# RMSE and MAE
# =========================
# Normalize actual ratings to 0-1 scale
foodcom["actual"] = foodcom["rating"] / 5

# CF error evaluation
cf_eval = foodcom.merge(cf, on="recipe_id", how="inner")

if len(cf_eval) == 0:
    raise ValueError("No matching recipe_id between foodcom and cf_results.")

cf_rmse = np.sqrt(
    mean_squared_error(
        cf_eval["actual"],
        cf_eval["cf_score"]
    )
)

cf_mae = mean_absolute_error(
    cf_eval["actual"],
    cf_eval["cf_score"]
)

# Hybrid error evaluation
hybrid_eval = foodcom.merge(hybrid, on="recipe_id", how="inner")

if len(hybrid_eval) == 0:
    raise ValueError("No matching recipe_id between foodcom and hybrid_scores.")

hybrid_rmse = np.sqrt(
    mean_squared_error(
        hybrid_eval["actual"],
        hybrid_eval["hybrid_score"]
    )
)

hybrid_mae = mean_absolute_error(
    hybrid_eval["actual"],
    hybrid_eval["hybrid_score"]
)

error_df = pd.DataFrame({
    "Method": ["CF", "Hybrid"],
    "RMSE": [round(cf_rmse, 4), round(hybrid_rmse, 4)],
    "MAE": [round(cf_mae, 4), round(hybrid_mae, 4)]
})

print("\nRMSE and MAE")
print(error_df)

error_df.to_csv("rmse_mae_results.csv", index=False)

print("\nFiles created:")
print("recommendation_metrics.csv")
print("rmse_mae_results.csv")