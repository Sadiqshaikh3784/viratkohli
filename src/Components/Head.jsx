import React from 'react';
import "../assets/Style.css";
import { Link } from 'react-router-dom';

export const Head = () => {
  return (
    <nav className="navbar">
      <h1>Virat Kohli's Portfolio 👑</h1>
      <ul className="ul">  
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Gallery">Gallery</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><a href="#footer" onClick={(e) => {
          e.preventDefault();
          document.querySelector('#footer').scrollIntoView({ behavior: 'smooth' });
        }}>Footer</a></li>
      </ul>
    </nav>
  );
};