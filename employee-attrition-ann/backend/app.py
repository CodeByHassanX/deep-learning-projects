from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from schemas import EmployeeData
from predict import predict_employee

app = FastAPI(
    title="Employee Attrition Prediction API",
    version="1.0"
)

# Allow React frontend to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development, we allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():

    return {
        "message":"Employee Attrition Prediction API"
    }


@app.post("/predict")
def predict(employee: EmployeeData):

    return predict_employee(employee.model_dump())