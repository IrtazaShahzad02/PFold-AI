import React from 'react';
import './AboutUs.css';
import NavBar from './NavBar';
import aboutUsImage from './pics/about us.jpg'; 
function AboutUs() {
    return (
        <div>
            <NavBar />
            <div id="image-container">
                <img src={aboutUsImage} alt="About Us" />
                <div id="text-overlay">
                    <h1>About Us</h1>
                    <p>
                        PFold AI is envisioned as a groundbreaking tool in the realm of computational biology,
                        specifically designed to address the challenge and intricacies involved in protein folding. This
                        software goes beyond traditional computational methods by leveraging the latest advancements in
                        Artificial Intelligence and Machine Learning. By doing so, it transforms the way the scientific
                        community approaches the puzzle of protein folding has far-reaching implications for numerous
                        fields, including medicine, environmental sciences, and bioengineering. Understanding protein
                        folding is key to unlocking many of biology's secrets.
                    </p>
                </div>
            </div>

            <div className="section">
                <div className="heading">Team Members:</div>
                <div className="boxes">
                    <div className="box1">
                        <h3>Irtaza Shahzad</h3>
                        <p>
                            Irtaza Shahzad leads our team and makes the big decisions. He is great at programming and
                            works hard to make sure our project does what it’s supposed to do. He makes sure everyone
                            stays on track and helps out with tough coding parts.
                        </p>
                    </div>
                    <div className="box2">
                        <h3>Muhammad Fahad Mohyuddin</h3>
                        <p>
                            Muhammad Fahad is really good at making websites. He makes sure our PFold AI website looks
                            good and is easy for people to use. He also helps with writing the code that makes the
                            website work.
                        </p>
                    </div>
                    <div className="box3">
                        <h3>Hafiz Muhammad Fahad</h3>
                        <p>
                            Hafiz Fahad writes all the important stuff down so we don’t forget what we did and how we
                            did it. He also helps write code, especially the parts that work behind the scenes. His notes
                            help us remember our work and explain it to others.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutUs;
