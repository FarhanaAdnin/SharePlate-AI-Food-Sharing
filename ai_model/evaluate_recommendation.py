import pandas as pd

# Load recommendation results
cf = pd.read_csv("cf_results.csv")
cbf = pd.read_csv("cbf_results.csv")
hybrid = pd.read_csv("hybrid_scores.csv")

# Top-K value
K = 10

# Define relevant items
# In this simple evaluation, items with high CF score are treated as relevant.
relevant_items = set(cf.sort_values("cf_score", ascending=False).head(K)["recipe_id"])

def precision_at_k(results, score_column, k=10):
    top_k_items = set(
        results.sort_values(score_column, ascending=False).head(k)["recipe_id"]
    )
    hits = len(top_k_items.intersection(relevant_items))
    return hits / k

cf_precision = precision_at_k(cf, "cf_score", K)
cbf_precision = precision_at_k(cbf, "cbf_score", K)
hybrid_precision = precision_at_k(hybrid, "hybrid_score", K)

evaluation = pd.DataFrame({
    "Method": ["Collaborative Filtering", "Content-Based Filtering", "Hybrid Recommendation"],
    "Precision@10": [cf_precision, cbf_precision, hybrid_precision]
})

print(evaluation)

evaluation.to_csv("recommendation_evaluation.csv", index=False)
print("\nFile generated: recommendation_evaluation.csv")
