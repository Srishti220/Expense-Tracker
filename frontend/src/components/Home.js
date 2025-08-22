import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import HeroImage from "../assets/hero.png"; // Optional hero image

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Manage Your Expenses Effortlessly</h1>
          <p>
            Expense Tracker helps you stay on top of your finances. Track your spending, 
            manage budgets, and gain insights into your financial habits — all in one place.
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate("/signup")}>Get Started</button>
          </div>
        </div>
        <div className="hero-image">
          <img src={HeroImage} alt="Expense Tracker Illustration" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Features</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <h3>Track Expenses</h3>
            <p>Log your daily expenses easily and monitor your spending trends.</p>
          </div>
          <div className="feature-card">
            <h3>Dashboard Insights</h3>
            <p>Visualize your expenses with charts and graphs for smarter decisions.</p>
          </div>
          <div className="feature-card">
            <h3>Set Goals</h3>
            <p>Set financial goals and stay motivated to save and spend wisely.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
