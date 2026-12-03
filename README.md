# SharePlate – AI-Powered Community Food Sharing Application

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Expo](https://img.shields.io/badge/Expo-000020?logo=expo) ![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase) ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![Flask](https://img.shields.io/badge/Flask-000000?logo=flask)

## Project Overview

SharePlate is a mobile application developed as a final-year project at Multimedia University (MMU). It aims to reduce food waste by connecting donors, recipients and communities, using AI-assisted food matching and personalized recommendations to support food distribution.

## Application Screenshots

| Login | Browse Food | Food Details |
| :---: | :---: | :---: |
| <img src="screenshots/login.webp" width="220" alt="Login"> | <img src="screenshots/browse-food.webp" width="220" alt="Browse food"> | <img src="screenshots/food-details.webp" width="220" alt="Food details"> |

| AI Matching | Top Recommended Food | Manage Listings |
| :---: | :---: | :---: |
| <img src="screenshots/ai-matches.webp" width="220" alt="AI matching"> | <img src="screenshots/top-recommendation.webp" width="220" alt="Top recommendation"> | <img src="screenshots/manage-listings.webp" width="220" alt="Manage listings"> |

The match percentages displayed in the screenshots are example recommendation scores, not overall model accuracy.

## Key Features

- Peer-to-peer and charity/community food sharing
- Multi-type food listings and listing management
- User authentication and profile management
- Search and filtering
- Pickup scheduling and notifications
- One-to-one and group messaging
- Reviews and ratings
- AI food matching and personalized recommendations

## Technology Stack

| Component | Technology |
| --- | --- |
| Mobile application | React Native, Expo, TypeScript |
| AI backend | Python, Flask |
| Database | Firebase Firestore |
| Authentication | Firebase Authentication |
| Recommendation methodology | Hybrid filtering and TOPSIS |

## System Architecture

```mermaid
graph TD
    A[React Native / Expo mobile app] --> B[Firebase Authentication]
    A --> C[Firebase Firestore]
    A --> D[Flask AI API]
    D --> E[Hybrid recommendation and TOPSIS ranking]
```

## AI Recommendation Methodology

SharePlate uses an urgency-aware hybrid recommendation approach combined with the Technique for Order Preference by Similarity to Ideal Solution (TOPSIS).

1. **Collaborative filtering:** cosine similarity for user interaction patterns.
2. **Content-based filtering:** TF-IDF for content similarity.
3. **Hybrid scoring:** `0.5 × CF score + 0.5 × CBF score`.
4. **TOPSIS ranking:** considers recommendation relevance, expiry urgency, distance, availability and quantity.

The project uses Food.com recipe and interaction datasets and CTGAN-generated synthetic data. Recommendation evaluation metrics include Precision@K, Recall@K, NDCG@K and MAP.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/FarhanaAdnin/SharePlate-AI-Food-Sharing.git
cd SharePlate-AI-Food-Sharing
```

From the folder containing `package.json`, install the mobile app dependencies and start Expo:

```bash
npm install
npx expo start
```

A configured Firebase project, a compatible Expo environment and the configured Flask API are needed for full functionality. The AI backend additionally requires the appropriate Python dependencies and datasets. Consult the source code for configuration requirements; do not commit private credentials.

## Repository Limitations

Large datasets and compressed AI resources are excluded due to file-size limitations. This repository is intended for academic and portfolio review; additional resources are required to reproduce the complete recommendation system.

## Project Information

- **Developer:** Farhana Adnin Binti Ahmad Effendi
- **Programme:** Bachelor of Computer Science (Hons) Software Engineering
- **University:** Multimedia University (MMU)
- **Project type:** Final Year Project (2025–2026)

## Acknowledgements

Thank you to my project supervisor and Multimedia University for their guidance throughout the development of SharePlate.
