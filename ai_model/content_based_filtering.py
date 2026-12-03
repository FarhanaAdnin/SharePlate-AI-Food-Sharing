import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Load dataset
df = pd.read_csv("preprocessed_foodcom_dataset.csv")

# Use smaller sample first
df = df.head(5000)

# Convert ingredients into text
df["ingredients"] = df["ingredients"].astype(str)

# TF-IDF vectorization
tfidf = TfidfVectorizer(stop_words="english")

tfidf_matrix = tfidf.fit_transform(df["ingredients"])

# Compute similarity
content_similarity = cosine_similarity(tfidf_matrix)

print("Content-Based Filtering completed!")
print("TF-IDF matrix shape:", tfidf_matrix.shape)
print("Content similarity shape:", content_similarity.shape)

# Create CBF score
cbf_scores = content_similarity.mean(axis=1)

cbf_results = pd.DataFrame({
    "recipe_id": df["recipe_id"],
    "food_name": df["name"],
    "cbf_score": cbf_scores
})

# Remove duplicate recipes
cbf_results = cbf_results.drop_duplicates(subset=["recipe_id"])

# Sort by CBF score
cbf_results = cbf_results.sort_values(
    by="cbf_score",
    ascending=False
)

# Save result
cbf_results.to_csv("cbf_results.csv", index=False)

print("\nTop 10 CBF Recommendations:")
print(cbf_results.head(10))