from tensorflow.keras.models import load_model
import joblib

model=load_model("../model/employee_attrition_ann.keras")

scaler=joblib.load("../model/scaler.pkl")

target_encoder=joblib.load("../model/target_encoder.pkl")
feature_encoders=joblib.load("../model/feature_encoders.pkl")

print("Model Loaded Successfully")
print("Scaler Loaded Successfully")
print("Feature Encoders Loaded Successfully")
print("Target Encoder Loaded Successfully")