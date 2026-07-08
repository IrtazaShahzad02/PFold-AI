import React from 'react';
import { Link } from 'react-router-dom';
// import './NavBar.css';  // Assuming you have a separate CSS for the NavBar

import logo from './pics/logo.jpg';

function NavBar() {
  return (
    <header>
      <nav>
        <div className="left">
        <img src={logo}  alt="Error" />
          <div>PFold - AI</div>
        </div>
        <div className="right">
          <ul>
            <li><Link to="/">Home Page</Link></li>
            <li><Link to="/accuracy-graph">Accuracy Graph</Link></li>
            <li><Link to="/article">Article</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
