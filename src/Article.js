import React from 'react';
import NavBar from './NavBar';
import './Article.css'; // Adjust path as needed

function Article() {
  return (
    <div>
      <NavBar />
      
      <div className="full-body">
        <div className="research-container">
          <div className="research">RESEARCH</div>
        </div>
        {/* ... Remaining HTML content from Article.html */}
      </div>
    </div>
  );
}

export default Article;
