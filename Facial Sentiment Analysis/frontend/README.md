# Facial Sentiment Analysis - Frontend 🎨

This is the frontend component of the Facial Sentiment Analysis application. It is a React single-page application built with Vite, using raw vanilla CSS for a modern, glassmorphism design.

## Features
- **Modern UI**: A dark-mode inspired glassmorphism aesthetic that looks premium and sleek.
- **Interactive Uploads**: Users can upload face images directly through a smooth interface.
- **Dynamic Results Visualization**: Real-time display of the predicted emotion and confidence scores using animated progress bars.
- **Reset Functionality**: Easy reset capabilities to quickly analyze consecutive images.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

## Backend Connection
By default, the frontend connects to the backend API running at `http://localhost:8000`. If your backend is running on a different port, update the `API_URL` constant in `src/App.jsx`.
