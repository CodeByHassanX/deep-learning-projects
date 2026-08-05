from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import tensorflow as tf
import numpy as np
import os
from pydantic import BaseModel
from utils import process_image

app = FastAPI(title="EmotionLens API", description="API for Facial Emotion Recognition")

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'models', 'best_emotion_model.keras')
try:
    model = tf.keras.models.load_model(MODEL_PATH)
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

# Standard FER2013 emotion labels
EMOTIONS = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral']

class EmotionResponse(BaseModel):
    emotion: str
    confidence: float
    all_scores: dict

@app.get("/")
def read_root():
    return {"message": "Welcome to EmotionLens API. Model status: " + ("Loaded" if model else "Failed to load")}

@app.post("/predict", response_model=EmotionResponse)
async def predict_emotion(file: UploadFile = File(...)):
    if not model:
        return {"error": "Model not loaded"}
        
    contents = await file.read()
    
    try:
        # Process the image to get it ready for the model
        processed_image = process_image(contents)
        
        # Make prediction
        predictions = model.predict(processed_image)
        prediction_scores = predictions[0]
        
        # Get the emotion with the highest score
        max_index = np.argmax(prediction_scores)
        predicted_emotion = EMOTIONS[max_index]
        confidence = float(prediction_scores[max_index])
        
        # Prepare all scores
        all_scores = {EMOTIONS[i]: float(prediction_scores[i]) for i in range(len(EMOTIONS))}
        
        return EmotionResponse(
            emotion=predicted_emotion,
            confidence=confidence,
            all_scores=all_scores
        )
    except Exception as e:
        from fastapi import HTTPException
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
