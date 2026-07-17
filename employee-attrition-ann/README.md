# 🔮 AI-Powered Employee Attrition Prediction

Welcome to the **Employee Attrition Prediction** platform! This system uses an Artificial Neural Network (ANN) to predict whether an employee is at high risk of leaving a company based on a wide range of factors including job satisfaction, compensation, travel habits, and more.

## 🚀 Overview

The application is split into a robust **FastAPI Python Backend** and a beautiful, interactive **React Frontend**. 

- **Backend (`/backend`)**: Loads a trained TensorFlow Keras model, processes incoming employee data (scaling and encoding), and returns a live prediction probability.
- **Frontend (`/frontend`)**: A modern, glassmorphic UI built in React (via Vite) where HR managers can input an employee's data and see a real-time risk analysis.
- **Model & Data (`/model`, `/data`)**: Contains the saved `.keras` neural network, label encoders, and scalers used by the backend.

---

## 💻 Getting Started

### 1. Start the Backend API
The backend requires a Python environment.

```bash
cd backend
# Activate your virtual environment
.venv\Scripts\activate
# Start the FastAPI server
uvicorn app:app --reload
```
The API will run at `http://localhost:8000`.

### 2. Start the Frontend UI
The frontend requires Node.js.

```bash
cd frontend
# Install dependencies
npm install
# Start the development server
npm run dev
```
The App will be available at `http://localhost:5173`.

---

## 📚 Learn More
Want to understand how this code works under the hood? Check out our full **[Technical Documentation](DOCUMENTATION.md)** which breaks down exactly what the frontend and backend do line by line!
