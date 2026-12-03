import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# Load dataset
df = pd.read_csv("preprocessed_foodcom_dataset.csv")
df = df.head(5000)

# Create user-item matrix
user_item_matrix = df.pivot_table(
    index="user_id",
    columns="recipe_id",
    values="rating"
).fillna(0)

# User similarity matrix
user_similarity = cosine_similarity(user_item_matrix)

print("Collaborative Filtering completed!")
print("User-item matrix shape:", user_item_matrix.shape)
print("Similarity matrix shape:", user_similarity.shape)

# Predict ratings using user-based CF
ratings_matrix = user_item_matrix.values

predicted_ratings = user_similarity.dot(ratings_matrix) / (
    np.abs(user_similarity).sum(axis=1).reshape(-1, 1) + 1e-8
)

# Average predicted score for each recipe
cf_scores = predicted_ratings.mean(axis=0)

cf_results = pd.DataFrame({
    "recipe_id": user_item_matrix.columns,
    "cf_score": cf_scores
})

# Min-max normalize CF scores to 0–1
min_score = cf_results["cf_score"].min()
max_score = cf_results["cf_score"].max()

cf_results["cf_score"] = (
    (cf_results["cf_score"] - min_score) /
    (max_score - min_score)
)

cf_results = cf_results.sort_values(by="cf_score", ascending=False)

cf_results.to_csv("cf_results.csv", index=False)

print("\nCF Score Statistics:")
print(cf_results["cf_score"].describe())

print("\nTop 10 CF Recommendations:")
print(cf_results.head(10))

print("\nFile generated: cf_results.csv")