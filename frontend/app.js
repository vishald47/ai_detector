const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('audioFile');

dropZone.addEventListener('click', () => {
  fileInput.click();
});

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    fileInput.files = files;
    updateDropZoneText(files[0].name);
  }
});

fileInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) {
    updateDropZoneText(e.target.files[0].name);
  }
});

function updateDropZoneText(fileName) {
  dropZone.innerHTML = `<p>File selected: ${fileName}</p>`;
}

async function detect() {
  const file = fileInput.files[0];
  if (!file) {
    alert('Please select an MP3 file.');
    return;
  }

  // Show loading and disable button
  document.getElementById('loading').style.display = 'block';
  document.getElementById('detectBtn').disabled = true;
  document.getElementById('output').innerHTML = '';

  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('http://localhost:8000/detect', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error('Failed to detect audio');
    }

    const result = await response.json();
    const aiPercentage = Math.round(result.ai_probability * 100);
    let justification = "";
    if (result.label === "AI") {
      justification = `This audio has a ${aiPercentage}% likelihood of being AI-generated based on audio analysis.`;
    } else if (result.label === "HUMAN") {
      justification = `This audio has a ${100 - aiPercentage}% likelihood of being human-made based on audio analysis.`;
    } else {
      justification = `The analysis is uncertain (${aiPercentage}% AI probability). More data may be needed for a definitive classification.`;
    }
    document.getElementById('output').innerHTML = `
      <p><b>Transcript:</b> ${result.text}</p>
      <p><b>AI Probability:</b> ${aiPercentage}%</p>
      <p><b>Justification:</b> ${justification}</p>
      <h2>Status: ${result.label}</h2>
    `;
  } catch (error) {
    document.getElementById('output').innerHTML = `<p>Error: ${error.message}</p>`;
  } finally {
    // Hide loading and enable button
    document.getElementById('loading').style.display = 'none';
    document.getElementById('detectBtn').disabled = false;
  }
}

