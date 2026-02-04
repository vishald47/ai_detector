# AI Audio Detector

A web application to detect if an uploaded MP3 audio file is AI-generated or human-made by analyzing the audio directly.

## Features
- Upload MP3 files via drag-and-drop or file explorer
- Automatic speech-to-text transcription using Whisper
- AI detection using a pre-trained audio deepfake classifier
- Simple web interface

## Structure
- `backend/`: Python FastAPI backend
- `frontend/`: Static HTML/CSS/JS frontend

## Quick Start

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Serve the static files:
   ```bash
   python -m http.server 3000
   ```
3. Open your browser and go to `http://localhost:3000`

## Usage
1. Select an MP3 file using the drag-and-drop zone or click to browse.
2. Click "Detect" to upload and analyze the audio.
3. View the transcription, AI probability, and detection result.

## Notes
- The AI detection analyzes the audio waveform directly using a deepfake detection model.
- Results may vary based on the quality and type of audio.