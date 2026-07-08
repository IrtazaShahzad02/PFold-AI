from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import tarfile
import gzip
import pickle
import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences
import py3Dmol

app = Flask(__name__)
CORS(app)  # Ensure CORS is enabled globally

# Load model and other necessary objects
model = load_model('trained_model.h5')

# Load tokenizer
with open('tokenizer.pickle', 'rb') as handle:
    tokenizer = pickle.load(handle)

# Load label encoder
with open('label_encoder.pickle', 'rb') as handle:
    label_encoder = pickle.load(handle)

data = pd.read_csv('AminoAcidsSequenceWD3.csv')

@app.route('/predict', methods=['POST'])
def predict():
    input_sequence = request.json['sequence']
    tokenized_sequence = tokenizer.texts_to_sequences([input_sequence])
    padded_sequence = pad_sequences(tokenized_sequence, maxlen=2531, padding='post')  # Ensure this maxlen matches your model's expected input
    prediction = model.predict(padded_sequence)
    predicted_label = label_encoder.inverse_transform([np.argmax(prediction)])

    return jsonify({'description': predicted_label[0]})

@app.route('/get-filename', methods=['POST'])
def get_filename():
    input_sequence = request.json['sequence']
    matched_row = data[data['Sequence'].astype(str) == input_sequence]
    if not matched_row.empty:
        return jsonify({'filename': matched_row.iloc[0]['File Name']})
    else:
        return jsonify({'error': 'No matching sequence found'}), 404

@app.route('/visualize', methods=['POST'])
def visualize():
    filename = request.json['filename']
    archive_path = 'PFOLDAIv2.tar'
    with tarfile.open(archive_path, 'r') as tar:
        target_file = tar.extractfile(filename)
        if target_file:
            with gzip.open(target_file, 'rt') as f:
                cif_string = f.read()
            return jsonify({'cifData': cif_string})
        else:
            return jsonify({'error': 'File not found in the archive'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)
