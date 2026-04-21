import React from 'react'

const Navbar = () => {
    return (
        <div>
            <nav className="navbar">
                <div className="nav-container">
                    <ul className="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
            </nav>

        </div>
    )
}

export default Navbar
