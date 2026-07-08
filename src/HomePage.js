import React, { useState } from 'react';
import axios from 'axios';
import './HomePage.css';
import background from './pics/background.jpg';
import logo from './pics/logo.jpg';

function HomePage() {
  const [inputSequence, setInputSequence] = useState('');
  const [result, setResult] = useState('');

  const handleInputChange = (event) => {
    setInputSequence(event.target.value);
  };

  const handleSubmit = async () => {
    try {
      const apiResponse = await axios.post('http://127.0.0.1:5000/predict', {
        sequence: inputSequence
      });
      const data = apiResponse.data;
      setResult(data.description);
    } catch (error) {
      console.error('Error during prediction:', error);
    }
  };

  const handleView3DModel = async () => {
    try {
      const filenameResponse = await axios.post('http://127.0.0.1:5000/get-filename', {
        sequence: inputSequence
      });

      const filename = filenameResponse.data.filename;

      const visualizeResponse = await axios.post('http://127.0.0.1:5000/visualize', {
        filename: filename
      });

      const cifData = visualizeResponse.data.cifData;

      const newWindow = window.open("", "_blank", "width=800,height=600");
      newWindow.document.write(`
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>3D Model</title>
            <script src="https://3dmol.csb.pitt.edu/build/3Dmol-min.js"></script>
          </head>
          <body>
            <div id="3dviewer" style="width: 100%; height: 100vh;"></div>
            <script>
              document.addEventListener('DOMContentLoaded', function() {
                console.log('CIF Data:', \`${cifData}\`);
                const viewerElement = document.getElementById('3dviewer');
                if (viewerElement) {
                  console.log('Viewer element found');
                  const viewer = $3Dmol.createViewer(viewerElement, { backgroundColor: "white" });
                  viewer.addModel(\`${cifData}\`, "cif");
                  viewer.setStyle({}, { cartoon: { color: "spectrum" } });
                  viewer.zoomTo();
                  viewer.render();
                  viewer.zoom(1.2, 2000);
                } else {
                  console.error('Viewer element not found');
                }
              });
            </script>
          </body>
        </html>
      `);

      newWindow.document.close();
    } catch (error) {
      console.error('Error during 3D visualization:', error);
    }
  };

  return (
    <div>
      <header>
        <nav>
          <div className="left">
            <img src={logo} alt="Error" />
            <div>PFold - AI</div>
          </div>
          <div className="right">
            <ul>
              <li><a href="/">Home Page</a></li>
              <li><a href="/accuracy-graph">Accuracy Graph</a></li>
              <li><a href="/article">Article</a></li>
              <li><a href="/about-us">About Us</a></li>
            </ul>
          </div>
        </nav>
      </header>
      <div className="back">
        <img src={background} alt="" />
        <div className="container">
          <div>Protein Folding</div>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="formgroup">
              <input type="text" value={inputSequence} onChange={handleInputChange} placeholder="Enter Amino Acid Sequence" />
              <button type="button" className="btn" onClick={handleSubmit}>Enter</button>
            </div>
            <div className="group">
              <input type="text" value={result} readOnly placeholder="" />
              <button type="button" className="btn2" onClick={handleView3DModel}>To view 3D Model</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
