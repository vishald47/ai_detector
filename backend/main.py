from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import aiofiles
import os
from asr import speech_to_text
from model import detect_ai

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/detect")
async def detect_audio(file: UploadFile = File(...)):
    # Save uploaded file temporarily
    temp_path = f"temp_{file.filename}"
    async with aiofiles.open(temp_path, 'wb') as out_file:
        content = await file.read()
        await out_file.write(content)
    
    try:
        # Transcribe audio
        text = speech_to_text(temp_path)
        # Detect if AI by analyzing audio
        ai_result = detect_ai(temp_path)
        result = {
            "text": text,
            **ai_result
        }
    finally:
        # Clean up temp file
        os.remove(temp_path)
    
    return result
