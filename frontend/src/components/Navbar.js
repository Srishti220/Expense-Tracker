import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left Section: Logo + Title */}
      <div className="navbar-left">
        <img src={logo} alt="Expense Tracker Logo" className="navbar-logo" />
        <span className="navbar-title">Expense Tracker</span>
      </div>

      {/* Right Section: Navigation Links */}
      <div className="navbar-right">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/login" className="btn">Login</Link>
        <Link to="/signup" className="btn btn-primary">Sign Up</Link>
      </div>
    </nav>
  );
};

export default Navbar;
