# 📖 Technical Documentation

This document serves as a guide to understanding the architecture and code of the Employee Attrition Prediction platform. 

We have two main components: the **Backend API** and the **Frontend User Interface**.

---

## 1. The Backend (Python + FastAPI)

The backend is responsible for receiving data, running it through the AI model, and sending back the result. It is built using **FastAPI**, a modern, fast web framework for building APIs in Python.

### `app.py`
This is the entry point of the server.
- **`FastAPI` Initialization**: We create an `app` instance that handles routing web traffic.
- **`CORSMiddleware`**: This is crucial. It tells the browser that it is safe for our Frontend (running on port 5173) to talk to our Backend (running on port 8000). Without this, browsers block the requests for security reasons (Cross-Origin Resource Sharing).
- **`/predict` Route**: We define a `POST` endpoint that accepts an `EmployeeData` payload. When the frontend submits the form, it hits this route, which then passes the data to the `predict_employee()` function.

### `schemas.py`
- Uses **Pydantic** to define what the incoming data should look like.
- The `EmployeeData` class maps out all 33 fields (like `Age`, `JobRole`, `MonthlyIncome`) and their data types. FastAPI uses this to automatically validate the incoming JSON from the frontend. If the frontend forgets a field, FastAPI returns an error automatically!

### `model_loader.py`
- Responsible for loading the heavy AI components into memory when the server starts.
- It loads:
  - The TensorFlow Keras ANN (`employee_attrition_ann.keras`).
  - The `scaler` (used to normalize numeric data to the same scale the model was trained on).
  - The `feature_encoders` (used to turn text like "Sales" into numbers).
  - The `target_encoder` (used to turn the final predicted number back into "Yes" or "No").

### `predict.py`
This is where the magic happens!
- It converts the incoming dictionary into a Pandas `DataFrame`.
- It loops through the `feature_encoders` to transform categorical text columns into numbers.
- It applies the `scaler` so numeric columns (like `MonthlyIncome`) are properly scaled.
- It calls `model.predict(X)` to get the probability of attrition (e.g., `0.85`).
- It applies a threshold (`>= 0.5`) to determine if the class is `Yes` or `No`, transforms it back using the `target_encoder`, and returns the final JSON to the frontend!

---

## 2. The Frontend (React + Vite)

The frontend is a Single Page Application (SPA) built with React. It provides a beautiful interface for users to enter data.

### `App.jsx`
This is the main layout component.
- **State Management**: It uses `useState` to track whether it's currently `isLoading`, if there is an `error`, and to store the `result` from the API.
- **`handlePredict` Function**: This function is triggered when the form is submitted. It uses the native `fetch` API to send an HTTP POST request to `http://localhost:8000/predict`. It converts the form data into a JSON string, waits for the response, and then updates the UI.
- **The UI**: It renders the Header, the `PredictionForm` (on the left), and the Result Card (on the right). Depending on the `result` state, it conditionally displays an empty state, a loading spinner, or the final probability chart.

### `components/PredictionForm.jsx`
- This component houses the massive 33-field input form.
- **`INITIAL_STATE`**: Defines the default values for every field so the user doesn't have to start from scratch.
- **`CATEGORICAL_OPTIONS`**: Contains the exact dropdown options expected by the backend's label encoders (e.g., `Travel_Rarely`, `Sales`).
- **`SECTIONS`**: An array that logically groups the 33 inputs into clean sections like "Personal Information" and "Compensation". The component maps over this array to automatically generate all the HTML `<input>` and `<select>` tags.
- **`handleChange`**: A single function that updates the React state whenever any input is typed into. It smartly converts strings to numbers when the input type is `number`.

### `index.css` & `App.css`
- **CSS Variables (`:root`)**: We define global colors, gradients, and border-radiuses to ensure the design remains consistent.
- **Glassmorphism**: We use `backdrop-filter: blur(12px)` and translucent backgrounds (`rgba()`) to create the sleek frosted glass effect on the form sections and result card.
- **SVG Animations**: The circular chart in the result section uses an SVG `<circle>` with `stroke-dasharray` controlled by React to physically draw the percentage ring when the probability is calculated.
