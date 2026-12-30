# Deep learning projects

| Project | What to explore |
| --- | --- |
| [Employee attrition](employee-attrition-ann/) | An artificial neural network for tabular employee data. Compare the [training notebook](employee-attrition-ann/model/employee_attrition_ann.ipynb) with the [prediction code](employee-attrition-ann/backend/predict.py). |
| [Facial sentiment analysis](Facial%20Sentiment%20Analysis/) | Image classification experiments in the [training notebook](Facial%20Sentiment%20Analysis/notebooks/emotion_training.ipynb) and an inference API. |
| [Stock price prediction](stock_price_prediction/) | A forecasting experiment with an [API](stock_price_prediction/backend/main.py) and web client. Treat predictions as experimental. |

## Running a project

Start with the README in the selected folder. Each backend has its own requirements. Create a fresh virtual environment for that backend and install its dependencies with `python -m pip install -r requirements.txt`. Install the frontend separately with `npm ci` from its frontend directory and run `npm run dev`.

Check the model and data paths before starting inference. Large datasets and trained weights may require separate setup.
