from transformers import pipeline

classifier = pipeline(
    "audio-classification",
    model="Gustking/wav2vec2-large-xlsr-deepfake-audio-classification"
)

def detect_ai(audio_path):
    result = classifier(audio_path)
    # Assuming the model outputs labels like 'real' and 'fake'
    # Find the label with highest score
    top_result = max(result, key=lambda x: x['score'])
    label = top_result['label']
    score = top_result['score']
    
    # Map to our labels
    if label.lower() == 'fake':
        ai_label = "AI"
        ai_prob = score
    elif label.lower() == 'real':
        ai_label = "HUMAN"
        ai_prob = 1 - score
    else:
        ai_label = "UNCERTAIN"
        ai_prob = 0.5
    
    return {
        "ai_probability": round(ai_prob, 2),
        "label": ai_label
    }
