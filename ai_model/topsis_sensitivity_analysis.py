import pandas as pd
from sklearn.preprocessing import MinMaxScaler

df = pd.read_csv("final_foodshare_recommendation.csv")

# Use available score column for selecting one record per food item
if "uahr_topsis_score" in df.columns:
    score_col = "uahr_topsis_score"
elif "TOPSIS_score" in df.columns:
    score_col = "TOPSIS_score"
elif "topsis_score" in df.columns:
    score_col = "topsis_score"
else:
    score_col = "hybrid_score"

df = df.sort_values(score_col, ascending=False)
df = df.drop_duplicates(subset=["food_name"], keep="first")

# Normalize required criteria
df["quantity_norm"] = df["quantity"] / df["quantity"].max()
df["distance_norm"] = df["distance_km"] / df["distance_km"].max()
df["urgency_norm"] = df["urgency_score"] / df["urgency_score"].max()

scenarios = {
    "A": {"urgency": 0.40, "quantity": 0.20, "availability": 0.20, "distance": 0.20},
    "B": {"urgency": 0.50, "quantity": 0.20, "availability": 0.15, "distance": 0.15},
    "C": {"urgency": 0.30, "quantity": 0.25, "availability": 0.20, "distance": 0.25},
}

def run_uahr_topsis(data, weights_dict, scenario_name):
    temp = data.copy()

    temp[f"rss_{scenario_name}"] = (
        weights_dict["urgency"] * temp["urgency_norm"] +
        weights_dict["quantity"] * temp["quantity_norm"] +
        weights_dict["availability"] * temp["availability_score"] +
        weights_dict["distance"] * (1 - temp["distance_norm"])
    )

    criteria = temp[["hybrid_score", f"rss_{scenario_name}"]]

    scaler = MinMaxScaler()
    normalized = scaler.fit_transform(criteria)

    topsis_weights = [0.50, 0.50]
    weighted_matrix = normalized * topsis_weights

    ideal_best = weighted_matrix.max(axis=0)
    ideal_worst = weighted_matrix.min(axis=0)

    distance_best = ((weighted_matrix - ideal_best) ** 2).sum(axis=1) ** 0.5
    distance_worst = ((weighted_matrix - ideal_worst) ** 2).sum(axis=1) ** 0.5

    temp[f"score_{scenario_name}"] = distance_worst / (
        distance_best + distance_worst
    )

    temp = temp.sort_values(by=f"score_{scenario_name}", ascending=False)
    temp[f"rank_{scenario_name}"] = range(1, len(temp) + 1)

    return temp[["food_name", f"rank_{scenario_name}", f"score_{scenario_name}"]]

results = []

for scenario_name, weights_dict in scenarios.items():
    result = run_uahr_topsis(df, weights_dict, scenario_name)
    results.append(result)

sensitivity = results[0]

for result in results[1:]:
    sensitivity = sensitivity.merge(result, on="food_name", how="outer")

# Keep unique food names only, based on best rank A
sensitivity = sensitivity.sort_values("rank_A").drop_duplicates(subset=["food_name"])

# Select top 10 from Scenario A
sensitivity_top = sensitivity.head(10)

sensitivity_top.to_csv("topsis_sensitivity_results.csv", index=False)

print("Sensitivity Analysis Completed!")
print(sensitivity_top)

print("\nFile generated: topsis_sensitivity_results.csv")