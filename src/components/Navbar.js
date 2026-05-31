import React from "react";
import{ Link } from 'react-router-dom';
import '../styles/NavBar.css';

const NavBar =() =>{
    return (
        <div className="navbar-custom">
            <div className="navbar-brand">
                <Link to="/">🏎️ LuxuryRide</Link>
            </div>
            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/gallery">Gallery</Link>
                <Link to="/compare">Compare</Link>
                <Link to="/mygarage">My Garage</Link>
            </div>
        </div>
    );
}

export default NavBar;