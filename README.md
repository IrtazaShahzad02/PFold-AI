# PFOLD AI — Protein Description Prediction & 3D Visualization

PFOLD AI is a full-stack deep learning web application that predicts a protein's
description from its amino acid sequence and renders the corresponding 3D
structure in the browser. A user pastes a sequence, an LSTM model predicts the
protein description, and the backend returns the protein's structure for
interactive 3D visualization.

This was our BS Computer Science final year project.

## Demo flow

1. User enters an amino acid sequence in the web UI.
2. The Flask API tokenizes the sequence and runs it through a trained LSTM model.
3. The predicted protein description is returned and displayed.
4. If a matching structure file is available, its 3D model is rendered with 3Dmol.js.

## Tech stack

| Layer      | Technologies                                             |
|------------|----------------------------------------------------------|
| Frontend   | React, React Router, 3Dmol.js, Axios                     |
| Backend    | Flask, Flask-CORS                                        |
| ML / Data  | TensorFlow / Keras (LSTM), scikit-learn, pandas, NumPy   |
| Training   | Jupyter Notebook (`PFOLD AI.ipynb`)                      |

## Model

- **Architecture:** Character-level `Embedding` -> `LSTM(128)` -> `LSTM(128)` ->
  `Dense(128, relu)` -> `Dense(softmax)`, with dropout for regularization.
- **Input:** amino acid sequences, tokenized at the character level and padded.
- **Output:** predicted protein description (multi-class classification).
- **Reported test accuracy:** ~30.2%. Protein structure prediction from raw
  sequence is a hard problem; this project is a proof of concept and a learning
  exercise rather than a production predictor.

The full training pipeline — data parsing, tokenization, model definition,
training, and evaluation — is in `PFOLD AI.ipynb`.

## Repository structure

```
pfold-ai/
├── PFOLD AI.ipynb          # Model training notebook (data prep -> train -> evaluate)
├── public/                 # React static assets
├── src/                    # React frontend (pages, components, styles)
├── server/
│   ├── app.py              # Flask API: /predict, /get-filename, /visualize
│   ├── trained_model.h5    # Trained Keras model
│   ├── tokenizer.pickle    # Fitted tokenizer
│   ├── label_encoder.pickle# Fitted label encoder
│   └── AminoAcidsSequenceWD3.csv  # Sequence -> filename lookup table
├── package.json
└── README.md
```

## Dataset & the structure archive (important)

The 3D visualization reads protein structure files (`.cif.gz`) from a large
archive that is **not included in this repository** because of its size
(~540 MB, above GitHub's file limit).

The archive is the publicly available AlphaFold predicted structure set for
*Campylobacter jejuni* (UniProt proteome **UP000000799**), available from the
[AlphaFold Protein Structure Database](https://alphafold.ebi.ac.uk/download).

To enable 3D visualization locally, download that proteome archive, place it in
the `server/` folder, and make sure the filename matches the `archive_path` in
`server/app.py`. Prediction of the protein description works without it — only
the 3D rendering step requires the archive.

## Running locally

### Prerequisites
- Node.js and npm
- Python 3.9+

### 1. Frontend
```bash
npm install
npm start
```
The app runs at http://localhost:3000.

### 2. Backend
```bash
cd server
pip install flask flask-cors tensorflow pandas numpy py3Dmol
python app.py
```
The API runs at http://localhost:5000.

## API endpoints

| Method | Endpoint        | Description                                        |
|--------|-----------------|----------------------------------------------------|
| POST   | `/predict`      | Returns the predicted protein description          |
| POST   | `/get-filename` | Looks up the structure filename for a sequence     |
| POST   | `/visualize`    | Returns the CIF structure data for 3D rendering    |

## Authors

Final year BS Computer Science project by:
- Hafiz Muhammad Fahad
- Irtaza Shahzad
- Muhammad Fahad Mohyuddin

Supervised by Dr. Saeed Iqbal.

## Note

This project was built for academic and educational purposes. The model is a
proof of concept demonstrating an end-to-end pipeline (data processing -> model
training -> REST API -> interactive frontend) rather than a production-grade
structure prediction tool.
