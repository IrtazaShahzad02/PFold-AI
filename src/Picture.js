import React from 'react';
import NavBar from './NavBar';
// import './Picture.css'; // Create and link CSS if needed

function Picture() {
  return (
    <div>
      <NavBar />
      <body>
        <img src="assets/P1.png" alt="Error" style={{ width: '100%', height: 'auto' }} />
      </body>
    </div>
  );
}

export default Picture;
