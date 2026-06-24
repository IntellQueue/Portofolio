import React from "react";
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Projects & Achievements</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/IntellQueue" target="_blank" rel="noreferrer"><h2>De’Amoura Website & AI Integration</h2></a>
                <p>Led end-to-end development of a smart catalog website for a local merchandise store. Integrated an AI assistant to optimize product search, automated cost calculations, and managed system analysis for seamless marketplace redirection.</p>
            </div>
            <div className="project">
                <a href="https://github.com/IntellQueue" target="_blank" rel="noreferrer"><h2>Adikara Competition: IT Integration Flow</h2></a>
                <p>Secured 3rd place by designing and analyzing the IT system integration flow for a business solution. Conducted risk-benefit analysis to align technology with strict business requirements.</p>
            </div>
            <div className="project">
                <a href="https://github.com/IntellQueue" target="_blank" rel="noreferrer"><h2>Bandung Map Explorer</h2></a>
                <p>Developed a mobile mapping application integrating OpenStreetMap, showcasing custom markers, location tracking, and navigation between Telkom University and various tourist spots in Bandung.</p>
            </div>
            <div className="project">
                <a href="https://github.com/IntellQueue" target="_blank" rel="noreferrer"><h2>Intelligent AI Chatbot</h2></a>
                <p>Created a chatbot application with database integration, optimizing message storage and user interaction flows for enhanced usability and responsiveness.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;