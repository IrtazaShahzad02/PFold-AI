import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './HomePage';
import Article from './Article';
import AboutUs from './AboutUs';
import AccuracyGraph from './AccuracyGraph';
import Picture from './Picture';
import SequenceAnalyzer from './SequenceAnalyzer'; // Import the new component
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/article" element={<Article />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/accuracy-graph" element={<AccuracyGraph />} />
        <Route path="/picture" element={<Picture />} />
        <Route path="/sequence-analyzer" element={<SequenceAnalyzer />} /> {/* New route for the SequenceAnalyzer */}
      </Routes>
    </Router>
  );
}

export default App;
