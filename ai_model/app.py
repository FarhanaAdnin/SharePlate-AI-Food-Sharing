from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

DATASET_PATH = "final_foodshare_recommendation.csv"


@app.route("/")
def home():
    return jsonify({
        "message": "FoodShare Recommendation API is running"
    })


@app.route("/recommendations", methods=["GET"])
def get_recommendations():
    if not os.path.exists(DATASET_PATH):
        return jsonify({
            "error": "final_foodshare_recommendation.csv not found. Please run foodshare_topsis.py first."
        }), 404

    df = pd.read_csv(DATASET_PATH)

    # Sort by TOPSIS score
    df = df.sort_values(by="topsis_score", ascending=False)

    # Keep only one best row for each food_name
    diverse_recommendations = df.drop_duplicates(subset=["food_name"], keep="first")

    # Take top 10 different foods
    top_recommendations = diverse_recommendations.head(10)

    result = top_recommendations[[
        "donor_id",
        "recipient_id",
        "food_id",
        "food_name",
        "food_category",
        "food_type",
        "quantity",
        "distance_km",
        "availability_status",
        "expiry_days",
        "urgency_score",
        "hybrid_score",
        "topsis_score"
    ]].to_dict(orient="records")

    return jsonify(result)
    
@app.route("/recommendations/<recipient_id>", methods=["GET"])
def get_recommendations_by_recipient(recipient_id):
    if not os.path.exists(DATASET_PATH):
        return jsonify({
            "error": "final_foodshare_recommendation.csv not found. Please run foodshare_topsis.py first."
        }), 404

    df = pd.read_csv(DATASET_PATH)

    filtered = df[df["recipient_id"] == recipient_id]

    if filtered.empty:
        return jsonify({
            "message": f"No recommendation found for {recipient_id}"
        })

    result = filtered.head(10)[[
        "donor_id",
        "recipient_id",
        "food_id",
        "food_name",
        "food_category",
        "food_type",
        "quantity",
        "distance_km",
        "availability_status",
        "expiry_days",
        "urgency_score",
        "hybrid_score",
        "topsis_score"
    ]].to_dict(orient="records")

    return jsonify(result)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)