import React, { useEffect, useState } from "react";
import "./Header.css";
import innotratLogo from "../../assets/innotrat-light.png";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

const Header = () => {
  const navigate = useNavigate();
  const LoginStatus = localStorage.getItem("x-access-token") ? true : false;
  const checkLoginStatus = () => {
    const token = localStorage.getItem("x-access-token");
    // if (token.length !== 0) {
    //   setIsLoggedIn(true);
    // }
  };

  useEffect(() => {
    checkLoginStatus(); // Check login status on mount
  }, []); // Only run once after mount

  const handleLogout = () => {
    localStorage.clear(); // Clear localStorage
    sessionStorage.clear(); // Clear sessionStorage
    navigate("/logins"); // Redirect to login page
  };

  return (
    <div className="header-container">
      <div className="header">
        <Link to="/" className="header-logo">
          <img src={innotratLogo} alt="Innotrat Logo" />
        </Link>

        <div className="header-user">
          {/* If logged in, show the Logout button */}
          {LoginStatus ? (
            <Button
              className="header-user-logout"
              onClick={handleLogout}
              sx={{ textTransform: "none" }}
            >
              Logout
            </Button>
          ) : (
            // If not logged in, show the Login button
            <Link to="/logins">
              <Button
                className="header-user-login"
                sx={{ textTransform: "none" }}
              >
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
