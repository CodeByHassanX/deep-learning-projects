# Facial Sentiment Analysis 🎭

A full-stack machine learning application that detects faces in uploaded images and predicts the person's emotional state using a Convolutional Neural Network (CNN).

## Features
- **FastAPI Backend**: A lightning-fast, asynchronous REST API serving the Keras CNN model.
- **React Frontend**: A stunning, modern, glassmorphism-styled UI built with React and Vite.
- **On-the-fly Image Processing**: Uses OpenCV's Haar Cascades to detect and extract faces from uploaded images before prediction.
- **Detailed Confidence Scores**: Returns predictions alongside confidence bars for 7 different emotions: Angry, Disgust, Fear, Happy, Sad, Surprise, and Neutral.

## Project Structure
```text
📁 Project Root
├── 📁 backend          # FastAPI server, ML models, and image processing utilities
├── 📁 frontend         # React + Vite web application
├── 📁 data             # Training datasets (fer2013.csv - note: not uploaded to GitHub due to size)
└── 📁 notebooks        # Jupyter notebooks used for data exploration and model training
```

## Getting Started

### Prerequisites
- Python 3.8+
- Node.js 18+

### 1. Starting the Backend
Navigate to the backend directory and install the requirements:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
The backend API will be available at `http://localhost:8000`.

### 2. Starting the Frontend
Open a new terminal, navigate to the frontend directory, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`.

## Model Information
The facial emotion model is a CNN trained on the FER-2013 dataset. It expects 48x48 grayscale face images as input.
