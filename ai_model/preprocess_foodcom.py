import pandas as pd

# Load datasets
recipes = pd.read_csv("RAW_recipes.csv")
interactions = pd.read_csv("RAW_interactions.csv")

print("Recipes:", recipes.shape)
print("Interactions:", interactions.shape)

# Select useful columns
recipes = recipes[[
    "id",
    "name",
    "ingredients",
    "tags",
    "nutrition"
]]

# Merge datasets
merged = interactions.merge(
    recipes,
    left_on="recipe_id",
    right_on="id",
    how="inner"
)

# Remove missing values
merged = merged.dropna()

# Save preprocessed dataset
merged.to_csv("preprocessed_foodcom_dataset.csv", index=False)

print("Done!")
print("Shape:", merged.shape)
print("Saved as preprocessed_foodcom_dataset.csv")