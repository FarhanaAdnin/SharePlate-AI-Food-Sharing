# SharePlate – AI-Powered Community Food Sharing Application

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase)
![Flask](https://img.shields.io/badge/Flask-000000?logo=flask)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo)

## Project Overview

SharePlate is an AI-powered community food-sharing 
mobile application developed to reduce food waste 
by connecting food donors, recipients, charities 
and local communities.

The application integrates a hybrid recommendation 
system with TOPSIS to provide personalized food 
recommendations and improve food distribution 
based on user preferences, urgency, distance, 
availability and quantity.

This project was developed as part of the Bachelor 
of Computer Science (Hons) Software Engineering 
Final Year Project at Multimedia University (MMU).

## Project Objectives

- Reduce food waste through community food sharing.
- Connect food donors with suitable recipients.
- Improve accessibility to surplus food.
- Provide personalized AI-powered recommendations.
- Prioritize suitable food listings based on 
  multiple decision-making criteria.

## Application Screenshots

### Authentication and Homepage

<p align="center">
  <img src="screenshots/login.png" width="220" alt="Login"/>
  <img src="screenshots/register.png" width="220" alt="Registration"/>
  <img src="screenshots/home.png" width="220" alt="Homepage"/>
</p>

### Food Sharing and AI Recommendations

<p align="center">
  <img src="screenshots/food-listing.png" width="220" alt="Food Listings"/>
  <img src="screenshots/food-details.png" width="220" alt="Food Details"/>
  <img src="screenshots/ai-recommendation.png" width="220" alt="AI Recommendations"/>
</p>

### Communication and Pickup Scheduling

<p align="center">
  <img src="screenshots/chat.png" width="220" alt="Chat"/>
  <img src="screenshots/group-chat.png" width="220" alt="Group Chat"/>
  <img src="screenshots/pickup-schedule.png" width="220" alt="Pickup Scheduling"/>
</p>

### Food Matching and User Profile

<p align="center">
  <img src="screenshots/food-matching.png" width="220" alt="Food Matching"/>
  <img src="screenshots/profile.png" width="220" alt="User Profile"/>
  <img src="screenshots/admin.png" width="220" alt="Admin Interface"/>
</p>

## Key Features

| Feature | Description |
|---|---|
| Peer-to-Peer Food Sharing | Connects individual food donors and recipients. |
| Charity and Community Sharing | Supports food distribution within communities. |
| Multi-Type Food Listings | Allows users to create different types of food listings. |
| User Authentication | Supports account registration and login. |
| Profile Management | Allows users to manage their personal profiles. |
| Search and Filtering | Helps users discover suitable food listings. |
| Pickup Scheduling | Coordinates food collection arrangements. |
| Notifications | Provides relevant application updates. |
| One-to-One Chat | Enables communication between individual users. |
| Group Chat | Supports community communication. |
| Reviews and Ratings | Encourages trust and accountability. |
| AI Food Matching | Matches users with suitable food listings. |
| Personalized Recommendations | Recommends food based on user preferences and relevant criteria. |

## Technology Stack

| Category | Technology |
|---|---|
| Mobile Development | React Native, Expo |
| Programming Languages | TypeScript, JavaScript, Python |
| Backend API | Flask |
| Database | Firebase Firestore |
| Authentication | Firebase Authentication |
| AI Methodology | Hybrid Recommendation System, TOPSIS |
| Data Processing | Python |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

## System Architecture

The application consists of three main components:

- Mobile application developed using React Native 
  and Expo.
- Firebase services for authentication and data 
  management.
- Python-based Flask API for AI recommendation 
  and food-matching functionality.

The mobile application communicates with Firebase 
and the AI backend to support food sharing, 
user interactions and personalized recommendations.

## AI Methodology

The recommendation system implements an 
Urgency-Aware Hybrid Recommendation approach 
combined with TOPSIS (UAHR-TOPSIS).

### 1. Collaborative Filtering

Uses cosine similarity to identify patterns 
in user preferences and interactions.

### 2. Content-Based Filtering

Uses TF-IDF to identify similarities between 
food-related content and user preferences.

### 3. Hybrid Recommendation

Combines collaborative filtering and 
content-based filtering using equal weights.

Hybrid Score = 0.5(CF Score) + 0.5(CBF Score)

### 4. TOPSIS Ranking

Ranks suitable food listings using multiple 
decision-making criteria:

- Hybrid recommendation score
- Food urgency and expiry
- Distance
- Availability
- Quantity

### 5. Personalized Recommendations

The final ranking is used to recommend suitable 
food listings based on user preferences and 
food-sharing requirements.

## Dataset and Data Processing

The recommendation system was developed using 
Food.com recipe and user-interaction datasets, 
together with synthetic data generated using CTGAN.

Data preprocessing was performed to prepare 
the datasets for recommendation and evaluation.

Large datasets and compressed AI resources are 
excluded from this repository due to file-size 
limitations.

## Evaluation Metrics

The recommendation system was evaluated using:

- Precision@K
- Recall@K
- NDCG@K
- Mean Average Precision (MAP)

These metrics assess recommendation relevance, 
retrieval performance and ranking quality.

## Getting Started

### Prerequisites

- Node.js and npm
- Python
- Expo development environment
- Firebase project configuration

### Clone the Repository

```bash
git clone https://github.com/FarhanaAdnin/SharePlate-AI-Food-Sharing.git
cd SharePlate-AI-Food-Sharing
```

### Install Frontend Dependencies

From the directory containing package.json:

```bash
npm install
```

### Run the Mobile Application

```bash
npx expo start
```

Use Expo Go or a compatible development build 
to launch the application.

### Backend Configuration

The AI backend requires the relevant Python 
dependencies, datasets and configuration.

Configure the Firebase services and AI backend 
API endpoint before running the full application.

Private credentials must not be committed 
to the repository.

## Repository Limitations

This repository is intended for academic and 
portfolio purposes.

Large AI datasets and compressed model resources 
are not included. Additional configuration and 
AI resources are required to reproduce the 
complete recommendation functionality.

## AI-Assisted Development Guidelines

The AGENTS.md file provides guidelines for 
AI-assisted development, including:

- Coding standards
- Security practices
- Code review
- Software testing
- Documentation
- AI recommendation system maintenance

## Project Information

- Project: Final Year Project (FYP)
- Programme: Bachelor of Computer Science (Hons) 
  Software Engineering
- University: Multimedia University (MMU)
- Development Period: 2025–2026
- Supervisor: Dr. Naveen Palanichamy

## Developer

**Farhana Adnin Binti Ahmad Effendi**

Computer Science (Software Engineering)

GitHub: https://github.com/FarhanaAdnin

## Acknowledgements

Special thanks to my project supervisor, 
Multimedia University and everyone who 
provided guidance and feedback throughout 
the development of SharePlate.
