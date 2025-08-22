import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import Logo from "../assets/logo.png"; // Place your logo in src/assets/logo.png

const Header = () => {
  return (
    <header className="header">
      <div className="logo-section">
        <img src={Logo} alt="Logo" className="logo-img" />
        <span className="logo-text">Expense Tracker</span>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/tracker">Track Expenses</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </nav>
    </header>
  );
};

export default Header;
