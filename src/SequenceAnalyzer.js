import React, { useState } from 'react';
import axios from 'axios';

function SequenceAnalyzer() {
    const [sequence, setSequence] = useState('');
    const [prediction, setPrediction] = useState('');
    const [error, setError] = useState('');

    const handlePredict = () => {
        axios.post('http://localhost:5000/predict', { sequence })
            .then(response => {
                setPrediction(response.data.description);
                setError('');
            })
            .catch(error => {
                setError('Prediction failed. ' + error.message);
                setPrediction('');
            });
    };

    const handleSequenceChange = (event) => {
        setSequence(event.target.value);
    };

    return (
        <div>
            <input type="text" value={sequence} onChange={handleSequenceChange} placeholder="Enter amino acid sequence" />
            <button onClick={handlePredict}>Predict</button>
            {prediction && <p>Prediction: {prediction}</p>}
            {error && <p>Error: {error}</p>}
        </div>
    );
}

export default SequenceAnalyzer;
