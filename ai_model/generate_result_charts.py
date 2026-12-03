import pandas as pd
import matplotlib.pyplot as plt

# ==============================
# HYBRID SCORE CHART
# ==============================

hybrid = pd.read_csv("hybrid_scores.csv")

top10_hybrid = (
    hybrid.sort_values(by="hybrid_score", ascending=False)
    .head(10)
)

plt.figure(figsize=(12,6))

plt.bar(
    top10_hybrid["recipe_name"],
    top10_hybrid["hybrid_score"]
)

plt.xticks(rotation=45, ha="right")
plt.ylabel("Hybrid Score")
plt.xlabel("Recipe")
plt.title("Top 10 Hybrid Recommendation Scores")

plt.tight_layout()

plt.savefig(
    "top10_hybrid_score_chart.png",
    dpi=300,
    bbox_inches="tight"
)

plt.show()