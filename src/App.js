import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Header from "./Components/Header/Header";
import AdminLogin from "./Components/AdminLogin/Login";
import Signup from "./Components/AdminSignup/Signup";
import AdminDashboard from "./Components/CollegeAdmins/AdminDashboard/Admin";
import Feedback from "./Components/CollegeAdmins/FeedBack/Feedback";
import Jd from "./Components/JobDescription/Jd";
import InternDescription from "./Components/CollegeAdmins/InternSection/InternDescription";

function App() {
  return (
    <>
      <div id="main-parent">
        <Router>
          <Header />
          <Routes>
            {/* Admin routes */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="*" element={<Navigate to="/admin-login" />} />
            <Route path="/admin-signup" element={<Signup />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/candidate-details" element={<Feedback />} />
            <Route path="/job-details" element={<Jd />} />
            <Route path="/intern-details" element={<InternDescription />} />
          </Routes>
          {/* <Footer /> */}
          {/* <StickyFooter /> */}
        </Router>
      </div>
    </>
  );
}

export default App;
