import pandas as pd
import numpy as np
import os
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def calculate_expiry_days(row):
    expiry_date = pd.to_datetime(row["expiry_date"], errors="coerce")
    request_date = pd.to_datetime(row["request_date"], errors="coerce")

    if pd.isna(expiry_date) or pd.isna(request_date):
        return 1

    days_left = (expiry_date - request_date).days
    return max(days_left, 0)


def urgency_score(days_left):
    if days_left <= 1:
        return 3
    elif days_left <= 3:
        return 2
    else:
        return 1


def availability_score(status):
    if status == "Available":
        return 1
    elif status == "Reserved":
        return 0.5
    else:
        return 0


def fallback_hybrid_score(row):
    score = 0

    if row["recommendation_status"] == "Recommended":
        score += 0.4
    elif row["recommendation_status"] == "Pending":
        score += 0.2

    if row["availability_status"] == "Available":
        score += 0.3
    elif row["availability_status"] == "Reserved":
        score += 0.15

    if row["distance_km"] <= 10:
        score += 0.2
    elif row["distance_km"] <= 20:
        score += 0.1

    if row["quantity"] >= 10:
        score += 0.1
    elif row["quantity"] >= 5:
        score += 0.05

    return score


def attach_hybrid_scores(foodshare_df):
    if not os.path.exists("hybrid_scores.csv"):
        print("hybrid_scores.csv not found. Using rule-based hybrid score.")
        foodshare_df["hybrid_score"] = foodshare_df.apply(fallback_hybrid_score, axis=1)
        return foodshare_df

    hybrid_df = pd.read_csv("hybrid_scores.csv")

    if "recipe_name" not in hybrid_df.columns or "hybrid_score" not in hybrid_df.columns:
        print("hybrid_scores.csv format incorrect. Using rule-based hybrid score.")
        foodshare_df["hybrid_score"] = foodshare_df.apply(fallback_hybrid_score, axis=1)
        return foodshare_df

    food_names = foodshare_df["food_name"].fillna("").astype(str)
    recipe_names = hybrid_df["recipe_name"].fillna("").astype(str)

    all_text = pd.concat([food_names, recipe_names], ignore_index=True)

    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform(all_text)

    food_vectors = tfidf_matrix[:len(food_names)]
    recipe_vectors = tfidf_matrix[len(food_names):]

    similarity = cosine_similarity(food_vectors, recipe_vectors)

    best_match_indices = similarity.argmax(axis=1)
    best_scores = similarity.max(axis=1)

    matched_recipe_names = hybrid_df.iloc[best_match_indices]["recipe_name"].values
    matched_hybrid_scores = hybrid_df.iloc[best_match_indices]["hybrid_score"].values

    foodshare_df["matched_recipe_name"] = matched_recipe_names
    foodshare_df["name_similarity_score"] = best_scores
    foodshare_df["hybrid_score"] = matched_hybrid_scores

    return foodshare_df


def topsis_ranking(dataset_path):
    df = pd.read_csv(dataset_path)

    print("Columns found:")
    print(df.columns.tolist())

    df["expiry_days"] = df.apply(calculate_expiry_days, axis=1)
    df["urgency_score"] = df["expiry_days"].apply(urgency_score)
    df["availability_score"] = df["availability_status"].apply(availability_score)

    df = attach_hybrid_scores(df)

    criteria = df[[
        "hybrid_score",
        "quantity",
        "urgency_score",
        "availability_score",
        "distance_km"
    ]].copy()

    normalized = criteria / np.sqrt((criteria ** 2).sum())

    weights = np.array([0.30, 0.20, 0.25, 0.10, 0.15])
    weighted = normalized * weights

    ideal_best = [
        weighted["hybrid_score"].max(),
        weighted["quantity"].max(),
        weighted["urgency_score"].max(),
        weighted["availability_score"].max(),
        weighted["distance_km"].min()
    ]

    ideal_worst = [
        weighted["hybrid_score"].min(),
        weighted["quantity"].min(),
        weighted["urgency_score"].min(),
        weighted["availability_score"].min(),
        weighted["distance_km"].max()
    ]

    distance_best = np.sqrt(((weighted - ideal_best) ** 2).sum(axis=1))
    distance_worst = np.sqrt(((weighted - ideal_worst) ** 2).sum(axis=1))

    df["topsis_score"] = distance_worst / (distance_best + distance_worst)

    df = df.sort_values(by="topsis_score", ascending=False)

    return df


if __name__ == "__main__":
    result = topsis_ranking("foodshare_ctgan_1000_fixed.csv")

    result.to_csv("final_foodshare_recommendation.csv", index=False)
    result.to_excel("final_foodshare_recommendation.xlsx", index=False)

    print("Done! Final recommendation ranking generated.")
    print(result.head(10))