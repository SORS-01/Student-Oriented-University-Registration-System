import React from "react";
import { Link } from "react-router-dom";
import HilcoeLogo from "../Images/Hilcoe_Logo_N.png";
import "../Navigation/Navigation.css";

function NavigationBar() {
  return (
    <nav className="Navigation">
      <img src={HilcoeLogo} alt="Hilcoe Logo" width="7%" />

      <Link to="/">Home</Link>
      <Link to="/academics">Academics</Link>
      <Link to="/registration">Registration</Link>
      <Link to="/feedback">Feedback</Link>

      <button>
        <Link to="/login">Logout</Link>
      </button>
    </nav>
  );
}

export default NavigationBar;
