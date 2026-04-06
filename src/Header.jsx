import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/projects">Projects</Link></li>
                    <li><Link to="/education">Education</Link></li>
                    <li><Link to="/internship">Internship</Link></li>
                    <li><Link to="/part-time-job">Part-Time Job</Link></li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;