import React from 'react';
import NavBar from './NavBar';
import './AccuracyGraph.css'; // Adjust path as needed
import acc1 from './pics/1.png'
import acc2 from './pics/2.png'
import acc3 from './pics/3.png'
import acc4 from './pics/4.png'
import linegraph from './pics/Line Graph.PNG'
import areagraph from './pics/Area Graph.PNG'
import bargraph from './pics/BarGraph.PNG'
function AccuracyGraph() {
  return (
    <div>
      <NavBar />
      <div className="background">
      <div className='heading'><h>Old Model Performance History</h></div>
      <div className="container5">
            <img src={linegraph}  alt="Error" />
          </div>
          <div className="container6">
            <img src={areagraph}  alt="Error" />
          </div>
          <div className="container7">
            <img src={bargraph}  alt="Error" />
          </div>
          <div className='heading'><h>Improved Model Performance History</h></div>
          <div className="container1">
            <img src={acc1}  alt="Error" />
          </div>
          <div className="container2">
            <img src={acc2}  alt="Error" />
          </div>
          <div className="container3">
            <img src={acc3}  alt="Error" />
          </div>
          <div className="container4">
            <img src={acc4}  alt="Error" />
          </div>  
      </div>
    </div>
  );
}

export default AccuracyGraph;
