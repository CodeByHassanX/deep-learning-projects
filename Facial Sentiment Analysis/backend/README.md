# Facial Sentiment Analysis - Backend 🧠

This is the backend for the Facial Sentiment Analysis application. Built with FastAPI and TensorFlow, it provides a fast and robust REST API to serve our pre-trained Keras models.

## Features
- **FastAPI**: Asynchronous and incredibly fast Python web framework.
- **Image Preprocessing**: Uses OpenCV (`cv2`) to automatically locate a human face in the uploaded image, crop it, and normalize it.
- **TensorFlow/Keras**: Loads and runs predictions on the `best_emotion_model.keras` trained on FER-2013 data.
- **Error Resiliency**: Contains fallback logic in case Haar Cascade face detection classifiers are missing, falling back to full-image inference.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the development server:
```bash
uvicorn main:app --reload --port 8000
```

## API Endpoints

### `POST /predict`
Accepts a multipart form data file containing an image.
Returns a JSON object matching the `EmotionResponse` schema:
```json
{
  "emotion": "Happy",
  "confidence": 0.98,
  "all_scores": {
    "Angry": 0.01,
    "Disgust": 0.0,
    "Fear": 0.0,
    "Happy": 0.98,
    "Sad": 0.0,
    "Surprise": 0.01,
    "Neutral": 0.0
  }
}
```
