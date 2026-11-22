import React from 'react';
import { Link } from 'react-router-dom';
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
            <ul className="navbar_links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/games">Games</Link></li>
                <li><Link to="/art">Art</Link></li>
                <li aria-hidden="true"><p style={{ color: 'white' }}>|</p></li>
                <li>
                    <a href="https://github.com/nicholas-holland-901" target="_blank" rel="noopener noreferrer">Github</a>
                </li>
                <li>
                    <a href="https://www.linkedin.com/in/nicholas-holland-307984399/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;