import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ExpenseTracker from "./components/ExpenseTracker";
import Dashboard from "./components/Dashboard";

function App() {
  // Shared state for expenses
  const [expenses, setExpenses] = useState([]);

  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/tracker"
          element={
            <ExpenseTracker
              expenses={expenses}
              setExpenses={setExpenses}
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={<Dashboard expenses={expenses} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
