import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const API_URL = 'http://localhost:8000'; // Make sure this matches FastAPI

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleReset = () => {
    setImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;

    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze image');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred during analysis');
    } finally {
      setLoading(false);
    }
  };

  // Helper to get emoji for emotion
  const getEmotionEmoji = (emotion) => {
    const map = {
      'Angry': '😠',
      'Disgust': '🤢',
      'Fear': '😨',
      'Happy': '😄',
      'Sad': '😢',
      'Surprise': '😲',
      'Neutral': '😐'
    };
    return map[emotion] || '🤔';
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">Facial Sentiment Analysis</h1>
        <p className="subtitle">Discover the unspoken feelings through AI</p>
      </header>

      <main className="main-content">
        <div className="card">
          <div className="upload-section">
            <div 
              className="preview-container" 
              onClick={handleUploadClick}
              style={{ cursor: 'pointer' }}
            >
              {previewUrl ? (
                <img src={previewUrl} alt="Preview" className="preview-image" />
              ) : (
                <div className="placeholder-text">
                  <span className="placeholder-icon">📸</span>
                  <span>Click to select an image</span>
                </div>
              )}
            </div>
            
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              ref={fileInputRef}
              className="file-input"
            />
            
            {image && !result && (
              <button 
                className="upload-btn" 
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? 'Analyzing...' : 'Analyze Emotion'}
              </button>
            )}

            {result && (
              <button 
                className="upload-btn" 
                onClick={handleReset}
                style={{ background: '#10b981' }}
              >
                Analyze Another Image
              </button>
            )}
            
            {error && <div style={{color: '#ef4444', marginTop: '1rem'}}>{error}</div>}
          </div>
        </div>

        <div className="card">
          <div className="results-section">
            {!result && !loading && (
              <div className="placeholder-text">
                <span className="placeholder-icon">✨</span>
                <span>Upload an image to see the magic happen</span>
              </div>
            )}
            
            {loading && <div className="loader"></div>}

            {result && !loading && (
              <>
                <div className="primary-emotion">
                  <div className="emotion-label">Primary Emotion</div>
                  <div className="emotion-value">
                    {getEmotionEmoji(result.emotion)} {result.emotion}
                  </div>
                </div>

                <div className="confidence-bar-container">
                  {Object.entries(result.all_scores)
                    .sort(([, a], [, b]) => b - a)
                    .map(([emotion, score]) => (
                    <div className="emotion-row" key={emotion}>
                      <span className="emotion-name">{emotion}</span>
                      <div className="bar-track">
                        <div 
                          className="bar-fill" 
                          style={{ width: `${(score * 100).toFixed(1)}%`, opacity: score > 0.1 ? 1 : 0.5 }}
                        ></div>
                      </div>
                      <span className="emotion-score">{(score * 100).toFixed(0)}%</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
