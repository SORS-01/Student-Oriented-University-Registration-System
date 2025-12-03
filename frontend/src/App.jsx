// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationBar from "./Pages/Navigation/Navigation.jsx";

// Import your pages
import Login from "./Pages/Login/Login.jsx";
import Home from "./Pages/Home/Home.jsx";
import Academics from "./Pages/Academic/Academic.jsx";
import Registration from "./Pages/Registration/Registration.jsx";
import Feedback from "./Pages/Feedback/Feedback.jsx";
import ForgetPassword from "./Pages/Forget Password/ForgetPassword.jsx";

function App() {
  return (
    
    <Router>
      <div>
        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/Registration" element={<Registration/>} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
