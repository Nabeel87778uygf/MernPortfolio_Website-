import React from 'react';

const Projects = () => {
    const projectList = [
        {
            title: "Portfolio Website",
            description: "A modern responsive portfolio built with React.js and CSS.",
            link: "#",
        },
        {
            title: "Recipe App",
            description: "A React app that displays recipes with search & filter features.",
            link: "#",
        },
        {
            title: "Todo App",
            description: "A simple and interactive task manager built using React and Node.js.",
            link: "#",
        },
        {
            title: "Todo App",
            description: "A simple and interactive task manager built using React and Node.js.",
            link: "#",
        },
        {
            title: "Todo App",
            description: "A simple and interactive task manager built using React and Node.js.",
            link: "#",
        },
        {
            title: "Todo App",
            description: "A simple and interactive task manager built using React and Node.js.",
            link: "#",
        },
    ];

    return (
        <section className="projects" id="projects">
            <div className="projects-container">
                <h2>My Projects</h2>
                <div className="project-grid">
                    {projectList.map((project, index) => (
                        <div key={index} className="project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn">
                                View Project
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
