import pandas as pd
from sklearn.preprocessing import MinMaxScaler

# Load dataset
df = pd.read_csv("final_foodshare_recommendation.csv")

# Normalize quantity and distance
df["quantity_norm"] = df["quantity"] / df["quantity"].max()
df["distance_norm"] = df["distance_km"] / df["distance_km"].max()

# RSS calculation
df["rss_score"] = (
    0.40 * (df["urgency_score"] / df["urgency_score"].max()) +
    0.20 * df["quantity_norm"] +
    0.20 * df["availability_score"] +
    0.20 * (1 - df["distance_norm"])
)

# UAHR-TOPSIS criteria: Hybrid Score + RSS
criteria = df[[
    "hybrid_score",
    "rss_score"
]]

# Normalize criteria
scaler = MinMaxScaler()
normalized = scaler.fit_transform(criteria)

# Equal weights for Hybrid Score and RSS
weights = [0.50, 0.50]

# Weighted matrix
weighted_matrix = normalized * weights

# Ideal best and worst
ideal_best = weighted_matrix.max(axis=0)
ideal_worst = weighted_matrix.min(axis=0)

# Distance from ideal best and worst
distance_best = ((weighted_matrix - ideal_best) ** 2).sum(axis=1) ** 0.5
distance_worst = ((weighted_matrix - ideal_worst) ** 2).sum(axis=1) ** 0.5

# TOPSIS score
df["uahr_topsis_score"] = distance_worst / (
    distance_best + distance_worst
)

# Sort by score
df = df.sort_values(
    by="uahr_topsis_score",
    ascending=False
)

# Save output
df.to_csv("uahr_topsis_results.csv", index=False)

print("UAHR-TOPSIS Ranking Completed!")
print(df[[
    "food_name",
    "food_category",
    "availability_status",
    "hybrid_score",
    "rss_score",
    "uahr_topsis_score"
]].head(10))

print("\nFile generated: uahr_topsis_results.csv")