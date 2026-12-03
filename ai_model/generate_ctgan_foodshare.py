import pandas as pd
import random
from sdv.metadata import SingleTableMetadata
from sdv.single_table import CTGANSynthesizer

# ==============================
# 1. LOAD SAMPLE DATASET
# ==============================
data = pd.read_csv("foodshare_sample.csv")

# ==============================
# 2. CREATE METADATA
# ==============================
metadata = SingleTableMetadata()
metadata.detect_from_dataframe(data)

# Remove wrong primary key detection
metadata.remove_primary_key()

# Treat IDs as categorical
metadata.update_column("donor_id", sdtype="categorical")
metadata.update_column("recipient_id", sdtype="categorical")
metadata.update_column("food_id", sdtype="categorical")

# ==============================
# 3. TRAIN CTGAN
# ==============================
ctgan = CTGANSynthesizer(
    metadata,
    epochs=300
)

ctgan.fit(data)

# ==============================
# 4. GENERATE 1000 ROWS
# ==============================
synthetic_data = ctgan.sample(num_rows=1000)

# ==============================
# 5. FIX FOOD CATEGORY & TYPE
# ==============================
food_mapping = {
    # Cooked Food
    "Chicken Fried Rice": ("Cooked Food", "Rice Meal"),
    "Nasi Lemak": ("Cooked Food", "Rice Meal"),
    "Chicken Rice": ("Cooked Food", "Rice Meal"),
    "Curry Rice": ("Cooked Food", "Rice Meal"),
    "Mee Goreng": ("Cooked Food", "Noodles"),
    "Fried Noodles": ("Cooked Food", "Noodles"),
    "Laksa": ("Cooked Food", "Noodles"),
    "Spaghetti Bolognese": ("Cooked Food", "Pasta"),
    "Carbonara": ("Cooked Food", "Pasta"),
    "Vegetable Soup": ("Cooked Food", "Soup"),
    "Chicken Soup": ("Cooked Food", "Soup"),

    # Bakery Items
    "Wholemeal Bread": ("Bakery Items", "Bread"),
    "White Bread": ("Bakery Items", "Bread"),
    "Chocolate Cake": ("Bakery Items", "Cake"),
    "Banana Cake": ("Bakery Items", "Cake"),
    "Croissant": ("Bakery Items", "Pastry"),
    "Curry Puff": ("Bakery Items", "Pastry"),
    "Cream Crackers": ("Bakery Items", "Biscuit"),
    "Cookies": ("Bakery Items", "Biscuit"),

    # Food Essentials
    "Jasmine Rice": ("Food Essentials", "Rice"),
    "Brown Rice": ("Food Essentials", "Rice"),
    "Wheat Flour": ("Food Essentials", "Flour"),
    "Brown Sugar": ("Food Essentials", "Sugar"),
    "Sunflower Oil": ("Food Essentials", "Cooking Oil"),
    "Sardine Can": ("Food Essentials", "Canned Food"),
    "Baked Beans": ("Food Essentials", "Canned Food"),

    # Fresh Produce
    "Carrot": ("Fresh Produce", "Vegetables"),
    "Broccoli": ("Fresh Produce", "Vegetables"),
    "Tomato": ("Fresh Produce", "Vegetables"),
    "Cabbage": ("Fresh Produce", "Vegetables"),
    "Apple": ("Fresh Produce", "Fruits"),
    "Banana": ("Fresh Produce", "Fruits"),
    "Orange": ("Fresh Produce", "Fruits"),
    "Mint Leaves": ("Fresh Produce", "Herbs"),
    "Coriander": ("Fresh Produce", "Herbs"),
}

synthetic_data["food_category"] = synthetic_data["food_name"].apply(
    lambda x: food_mapping.get(x, ("Unknown", "Unknown"))[0]
)

synthetic_data["food_type"] = synthetic_data["food_name"].apply(
    lambda x: food_mapping.get(x, ("Unknown", "Unknown"))[1]
)

# ==============================
# 6. FIX DONOR & RECIPIENT IDS
# ==============================
donors = [f"D{str(i).zfill(3)}" for i in range(1, 101)]
recipients = [f"R{str(i).zfill(3)}" for i in range(1, 501)]

synthetic_data["donor_id"] = [
    random.choice(donors) for _ in range(len(synthetic_data))
]

synthetic_data["recipient_id"] = [
    random.choice(recipients) for _ in range(len(synthetic_data))
]

# Regenerate food_id neatly
synthetic_data["food_id"] = [
    f"F{str(i).zfill(4)}" for i in range(1, len(synthetic_data) + 1)
]

# ==============================
# 7. SORT DATASET
# ==============================
synthetic_data = synthetic_data.sort_values(
    by=["donor_id"]
).reset_index(drop=True)

# ==============================
# 8. SAVE DATASET
# ==============================
synthetic_data.to_csv("foodshare_ctgan_1000_fixed.csv", index=False)
synthetic_data.to_excel("foodshare_ctgan_1000_fixed.xlsx", index=False)

print("Done! Dataset generated successfully.")
print(synthetic_data.head(20))