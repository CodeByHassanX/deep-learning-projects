import { useState } from 'react';
import PredictionForm from './components/PredictionForm';
import './App.css';

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async (formData) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch prediction');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error('Prediction error:', err);
      setError('An error occurred while connecting to the server. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <div className="logo-icon"></div>
          <h1>HR Analytics Hub</h1>
        </div>
        <p className="subtitle">AI-Powered Employee Attrition Prediction</p>
      </header>

      <main className="main-content">
        <div className="left-panel">
          <PredictionForm onSubmit={handlePredict} isLoading={isLoading} />
        </div>
        
        <div className="right-panel">
          <div className="result-card glass-panel">
            <h2>Analysis Result</h2>
            
            {isLoading && (
              <div className="loading-state">
                <div className="pulse-ring"></div>
                <p>Analyzing employee profile...</p>
              </div>
            )}
            
            {error && (
              <div className="error-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p>{error}</p>
              </div>
            )}
            
            {!isLoading && !error && !result && (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                <p>Submit the form to see attrition probability</p>
              </div>
            )}

            {!isLoading && result && (
              <div className={`prediction-result animate-in ${result.prediction === 'Yes' ? 'risk-high' : 'risk-low'}`}>
                <div className="status-badge">
                  {result.prediction === 'Yes' ? 'High Risk of Attrition' : 'Low Risk of Attrition'}
                </div>
                
                <div className="probability-display">
                  <div className="prob-circle">
                    <svg viewBox="0 0 36 36" className="circular-chart">
                      <path className="circle-bg"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path className="circle"
                        strokeDasharray={`${result.probability * 100}, 100`}
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <text x="18" y="20.35" className="percentage">
                        {Math.round(result.probability * 100)}%
                      </text>
                    </svg>
                  </div>
                  <div className="prob-details">
                    <span className="label">Attrition Probability</span>
                    <p className="description">
                      {result.prediction === 'Yes' 
                        ? 'This employee shows significant signs of leaving the company.'
                        : 'This employee is likely to stay with the company.'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
