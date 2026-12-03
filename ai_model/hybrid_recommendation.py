import pandas as pd
import numpy as np

from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer


# ==============================
# 1. LOAD FOOD.COM DATASET
# ==============================
def load_foodcom_data():
    recipes = pd.read_csv("RAW_recipes.csv")
    interactions = pd.read_csv("RAW_interactions.csv")

    recipes = recipes[["id", "name", "ingredients", "tags"]]
    interactions = interactions[["user_id", "recipe_id", "rating"]]

    recipes = recipes.dropna()
    interactions = interactions.dropna()

    return recipes, interactions


# ==============================
# 2. COLLABORATIVE FILTERING SCORE
# ==============================
def collaborative_filtering_score(interactions):
    # Limit data to avoid memory issue
    interactions = interactions.head(5000)

    user_item_matrix = interactions.pivot_table(
        index="user_id",
        columns="recipe_id",
        values="rating"
    ).fillna(0)

    item_similarity = cosine_similarity(user_item_matrix.T)

    cf_scores = item_similarity.mean(axis=1)

    cf_df = pd.DataFrame({
        "recipe_id": user_item_matrix.columns,
        "cf_score": cf_scores
    })

    cf_df["cf_score"] = (
        cf_df["cf_score"] - cf_df["cf_score"].min()
    ) / (
        cf_df["cf_score"].max() - cf_df["cf_score"].min()
    )

    return cf_df


# ==============================
# 3. CONTENT-BASED FILTERING SCORE
# ==============================
def content_based_score(recipes):
    recipes = recipes.head(5000).copy()

    recipes["combined_features"] = (
        recipes["ingredients"].astype(str) + " " +
        recipes["tags"].astype(str) + " " +
        recipes["name"].astype(str)
    )

    tfidf = TfidfVectorizer(stop_words="english", max_features=3000)
    tfidf_matrix = tfidf.fit_transform(recipes["combined_features"])

    content_similarity = cosine_similarity(tfidf_matrix)

    cbf_scores = content_similarity.mean(axis=1)

    cbf_df = pd.DataFrame({
        "recipe_id": recipes["id"],
        "recipe_name": recipes["name"],
        "cbf_score": cbf_scores
    })

    cbf_df["cbf_score"] = (
        cbf_df["cbf_score"] - cbf_df["cbf_score"].min()
    ) / (
        cbf_df["cbf_score"].max() - cbf_df["cbf_score"].min()
    )

    return cbf_df


# ==============================
# 4. HYBRID FUSION
# ==============================
def create_hybrid_scores():
    recipes, interactions = load_foodcom_data()

    cf_df = collaborative_filtering_score(interactions)
    cbf_df = content_based_score(recipes)

    hybrid_df = pd.merge(
        cbf_df,
        cf_df,
        on="recipe_id",
        how="left"
    )

    hybrid_df["cf_score"] = hybrid_df["cf_score"].fillna(0)

    hybrid_df["hybrid_score"] = (
        0.5 * hybrid_df["cf_score"] +
        0.5 * hybrid_df["cbf_score"]
    )

    hybrid_df = hybrid_df.sort_values(
        by="hybrid_score",
        ascending=False
    )

    hybrid_df.to_csv("hybrid_scores.csv", index=False)

    print("Hybrid scores generated successfully.")
    print(hybrid_df.head(10))

    return hybrid_df


if __name__ == "__main__":
    create_hybrid_scores()