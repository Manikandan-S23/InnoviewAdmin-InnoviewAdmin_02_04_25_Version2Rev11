import React, { useState } from "react";
import Button from "@mui/material/Button";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { HOSTED_API } from "../../Global";
import axios from "axios";
import "./Signup.css";
import Signup from "../../assets/LoginScreens/Signup.svg";
import { toast } from "react-toastify";

function AdminSignup() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Validation schema for form fields using Yup
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    username: Yup.string().required("Username is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    mobile_no: Yup.string().required("Phone number is required"),
    password: Yup.string().required("Password is required"),
  });

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleSignup = async (values) => {
    try {
      // https://dummy.innotrat.in/internaluser/signup
      const response = await axios.post(
        `${HOSTED_API}/internaluser/signup`,
        values
      );
      // Check if response status is 200 or 201 to indicate success
      if (response.status === 200 || response.status === 201) {
        toast.success(response.data.message);
        navigate("/admin-login");
      } else {
        toast.error(
          response.data.message || "Signup failed, please try again."
        );
      }
    } catch (error) {
      // console.log(error);

      // Safely access error message to prevent crashing in case of missing data
      const errorMessage =
        error.response?.data?.message || "An error occurred. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="recruiters-form-tab">
      <div className="image-wrapper">
        <img className="image-signup" src={Signup} alt="signup-image" />
      </div>
      <div className="recruiters-form-wrapper">
        <div className="admin-signup">Admin's Signup</div>
        <Formik
          initialValues={{
            name: "",
            username: "",
            mobile_no: "",
            email: "",
            password: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSignup} // Pass the function reference instead of calling it
        >
          {({ errors, touched }) => (
            <Form className="signup-form">
              <div className="form-group">
                <label className="signup-recruitment-label" htmlFor="name">
                  Name
                </label>
                <Field
                  type="text"
                  name="name"
                  className="signup-recruitment-input"
                  placeholder="Enter Name"
                />
                {errors.name && touched.name && (
                  <div className="error">{errors.name}</div>
                )}
              </div>

              <div className="form-group">
                <label className="signup-recruitment-label" htmlFor="username">
                  Username
                </label>
                <Field
                  type="text"
                  name="username"
                  className="signup-recruitment-input"
                  placeholder="Enter Username"
                />
                {errors.username && touched.username && (
                  <div className="error">{errors.username}</div>
                )}
              </div>

              <div className="form-group">
                <label className="signup-recruitment-label" htmlFor="email">
                  Email
                </label>
                <Field
                  type="email"
                  name="email"
                  className="signup-recruitment-input"
                  placeholder="Enter Your Official Email"
                />
                {errors.email && touched.email && (
                  <div className="error">{errors.email}</div>
                )}
              </div>

              <div className="form-group">
                <label className="signup-recruitment-label" htmlFor="mobile_no">
                  Phone number
                </label>
                <Field
                  type="text"
                  name="mobile_no"
                  className="signup-recruitment-input"
                  placeholder="Enter Phone No"
                />
                {errors.mobile_no && touched.mobile_no && (
                  <div className="error">{errors.mobile_no}</div>
                )}
              </div>

              <div className="form-group">
                <label className="signup-recruitment-label" htmlFor="password">
                  Password
                </label>
                <div className="password-input-wrapper">
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="signup-recruitment-input"
                    placeholder="Password"
                  />
                  <span
                    className="toggle-password"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </span>
                </div>
                {errors.password && touched.password && (
                  <div className="error">{errors.password}</div>
                )}
              </div>

              <div className="step2-button-section">
                <Button
                  className="step2-button sign-up"
                  sx={{ fontSize: 14, width: "fitContent" }}
                  type="submit"
                  variant="contained"
                >
                  Sign Up
                </Button>
              </div>
            </Form>
          )}
        </Formik>
        <div className="create-new-account-container">
          <div>
            Already have an Account?{" "}
            <Link className="link-tag" to="/admin-login">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSignup;
