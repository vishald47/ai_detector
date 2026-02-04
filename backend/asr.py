import whisper
import librosa
import numpy as np

model = whisper.load_model("base")

def speech_to_text(audio_path):
    # Load audio file
    audio, sr = librosa.load(audio_path, sr=16000)  # Whisper expects 16kHz
    # Transcribe
    result = model.transcribe(audio)
    return result["text"]
