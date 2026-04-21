import React from 'react'
import Nabeelimage from '../images/Nabeelimage.png'

const Home = () => {
    return (
        <div>
            <section className="home" id="home">
                <div className="home-content">
                    <h1>Hello, I’m <span className="highlight">Nabeel Ahmad</span></h1>
                    <h2>Frontend Developer | React Enthusiast</h2>
                    <p>
                        I build modern, responsive, and interactive web applications.
                        My portfolio showcases projects in React, Node.js, and UI design.
                    </p>
                    <div className="buttons">
                        <a href="#projects" className="btn">View Projects</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>
                <div className="home-image">
                    <img src={Nabeelimage} alt="profile" />
                </div>
            </section>
        </div>
    )
}

export default Home
