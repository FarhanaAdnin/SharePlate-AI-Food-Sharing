import pandas as pd

# Load real CF and CBF results
cf = pd.read_csv("cf_results.csv")
cbf = pd.read_csv("cbf_results.csv")

# Make sure column names are correct
cf = cf.rename(columns={"rating": "cf_score"})

# Merge CF and CBF using recipe_id
hybrid = pd.merge(cbf, cf, on="recipe_id", how="left")

# If CF score missing, set to 0
hybrid["cf_score"] = hybrid["cf_score"].fillna(0)

# Calculate hybrid score
hybrid["hybrid_score"] = (
    0.5 * hybrid["cf_score"] +
    0.5 * hybrid["cbf_score"]
)

# Sort by hybrid score
hybrid = hybrid.sort_values(by="hybrid_score", ascending=False)

# Save result
hybrid.to_csv("hybrid_scores.csv", index=False)

print("Hybrid Fusion completed!")
print(hybrid.head(10))