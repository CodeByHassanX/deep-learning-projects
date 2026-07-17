import pandas as pd

from model_loader import (
    model,
    scaler,
    feature_encoders,
    target_encoder
)

def predict_employee(data):

    df = pd.DataFrame([data])

    # Encode categorical columns
    for column, encoder in feature_encoders.items():
        df[column] = encoder.transform(df[column])

    # Scale
    X = scaler.transform(df)

    # Predict
    prediction = model.predict(X, verbose=0)

    probability = float(prediction[0][0])

    prediction_class = int(probability >= 0.5)

    result = target_encoder.inverse_transform([prediction_class])[0]

    return {
        "prediction": result,
        "probability": round(probability,4)
    }