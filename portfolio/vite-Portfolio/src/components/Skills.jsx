import React from 'react'

const Skills = () => {
    const skills = [
        "HTML", "CSS", "JavaScript", "React.js", 
        "Node.js", "Express.js", "MongoDB", 
        "Git & GitHub", "Firebase", "Material UI"
    ];
    return (
        <div>
            <section className='skills' id="skills">
                <div id="skills-container">
                    <h2>My Skills</h2>
                    <div className="skills-grid">
                        {skills.map((skill,index)=>(
                            <div key={index} className='skill-card'>
                                {skill}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            

        </div>
    )
}

export default Skills
