import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode, faBrain, faPenNib } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "React",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "SASS",
    "Flask",
    "Python",
    "Java",
    "C++",
    "SQL",
    "PostgreSQL",
    "Postman"
];

const labelsSecond = [
    "Python",
    "Scikit-Learn",
    "TensorFlow",
    "AI Integration",
    "System Analysis",
    "Network Analysis",
    "Git",
    "GitHub"
];

const labelsThird = [
    "Technical Writing",
    "Documentation",
    "Project Management",
    "Teamwork",
    "Leadership",
    "Critical Thinking",
    "Effective Communication"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faLaptopCode} size="3x"/>
                    <h3>Full Stack Web & App Dev</h3>
                    <p>I build responsive, intuitive, and feature-rich web applications. Skilled in modern frontend frameworks like React, backend APIs, and database systems, ensuring seamless user experiences.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faBrain} size="3x"/>
                    <h3>Machine Learning & AI</h3>
                    <p>Enthusiastic about AI-related systems. Experienced in developing machine learning models and integrating intelligent AI assistants into web platforms to optimize search, automate tasks, and provide recommendations.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPenNib} size="3x"/>
                    <h3>IT Technical Writing</h3>
                    <p>Strong background in system analysis, network engineering, and translating complex programming and architectural concepts into clear, structured, and user-friendly documentation.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Skills:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;