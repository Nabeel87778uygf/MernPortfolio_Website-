import React from 'react'

const Aboutme = () => {
    return (
        <div>
            <section className="about" id="about">
                <div className="about-container">
                    <h2>About Me</h2>
                    <p>
                        Hi, I’m <span className="highlight">Nabeel Ahmad</span>, a passionate
                        Frontend Developer who loves building modern, interactive, and user-friendly
                        web applications. I specialize in <b>React.js, JavaScript, and UI design</b>.
                        I enjoy solving problems and turning ideas into reality.
                    </p>

                    <div className="about-details">
                        <div className="about-card">
                            <h3>🎓 Education</h3>
                            <p>BS Software Engineering </p>
                            

                        </div>
                        <div className="about-card">
                            <h3>💼 Experience</h3>
                            <p>No Experience yet (Fresh Gradguate)</p>
                        </div>
                        <div className="about-card">
                            <h3>⚡ Skills</h3>
                            <p>HTML,CSS,Bootstrap,React.js, JavaScript, Tailwind CSS ,Material UI, Node.js,Express js ,Mongo DB</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Aboutme
