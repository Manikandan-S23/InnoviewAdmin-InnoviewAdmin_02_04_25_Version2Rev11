import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import Admin from "../../assets/LoginScreens/Admin1.png";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import { HOSTED_API } from "../../Global";
import { toast } from "react-toastify";
import ChangePasswordPopup from "../ForgotPassword/PasswordPopup";

//newly added
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { TextField, Checkbox, FormControlLabel } from "@mui/material";
//end

function AdminLogin() {
  const [openPopup, setOpenPopup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  // console.log(user_id, "post");

  const validationSchema = Yup.object({
    emailPhone: Yup.string().required("Email or phone number is required"),
    password: Yup.string().required("Password is required"),
  });

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleLogin = async (values) => {
    // https://dummy.innotrat.in/internaluser/signin
    try {
      const response = await axios.post(`${HOSTED_API}/internaluser/signin`, {
        email_or_phone: values.emailPhone,
        password: values.password,
      });
      // console.log(response, "post");

      // Check if login is successful
      if (response.status === 200 || response.status === 201) {
        localStorage.setItem("user_id", response.data.user_id);
        localStorage.setItem("x-access-token", response.data.token);
        toast.success("Login successful");
        navigate("/admin-dashboard"); // Navigate only if login is successful
      }
    } catch (error) {
      // If the request fails, handle the error here
      if (error.response) {
        // Check if there is a response from the server
        toast.error(
          "Login failed: " + (error.response.data.message || "Unknown error")
        );
      } else {
        console.error("Error:", error.message);
        toast.error("An error occurred. Please try again.");
      }
    }
  };

  const handlePopupClose = () => {
    setOpenPopup(false);
  };

  const handlePopupSubmit = async (data) => {
    try {
      const response = await axios.post(`${HOSTED_API}/forgot-password`, data);

      if (response.status === 200 || response.status === 201) {
        toast.success("Password has been changed successfully");
        setOpenPopup(false); // Close the popup after successful submission
      }
    } catch (error) {
      console.error("Error while changing password:", error);
      toast.error(
        error.response?.data?.message || "An error occurred. Please try again."
      );
    }
  };
  return (
    <div className="recruiters-login-wrapper">
      <div className="recruiter-login-container">
        <div className="image-section">
          <img className="recruiter-login-side" src={Admin} alt="login-page" />
        </div>
        <div className="login-form-section">
          <div className="login-title">Admin's Login</div>
          <Formik
            initialValues={{
              emailPhone: "",
              password: "",
              rememberMe: false,
            }}
            validationSchema={validationSchema}
            onSubmit={handleLogin}
          >
            {({ values, handleChange }) => (
              <Form>
                <div>
                  <label className="login-recruitment-label">
                    Email address or Phone number
                  </label>
                  <Field
                    type="text"
                    name="emailPhone"
                    className="login-recruitment-input"
                    placeholder="Enter email or phone number"
                  />
                  <ErrorMessage
                    name="emailPhone"
                    component="div"
                    className="error-message"
                  />
                </div>
                <div>
                  <small className="text-muted">
                    We'll never share your email with anyone else.
                  </small>
                </div>

                <div>
                  <label className="login-recruitment-label">Password</label>
                  <div className="password-input-wrapper">
                    <Field
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="login-recruitment-input"
                      placeholder="Password"
                    />
                    <span
                      className="toggle-password"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </span>
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="error-message"
                  />
                </div>

                <div className="login-remember">
                  <Field
                    type="checkbox"
                    name="rememberMe"
                    checked={values.rememberMe}
                    onChange={handleChange}
                  />
                  <label className="login-recruitment-label">Remember me</label>
                </div>
                <div>
                  <Link onClick={() => setOpenPopup(true)} className="link-tag">
                    Forgot Password
                  </Link>
                  {/* Change Password Popup */}
                  <ChangePasswordPopup
                    open={openPopup}
                    onClose={handlePopupClose}
                    onSubmit={handlePopupSubmit}
                  />
                </div>

                <div className="button-section">
                  <Button variant="contained" type="submit">
                    Login
                  </Button>
                </div>
              </Form>
            )}
          </Formik>

          {/* <div className="create-new-account-container">
            <div>
              Don't have an Account?{" "}
              <Link className="link-tag" to="/admin-signup">
                Register
              </Link>
            </div>
          </div> */}
        </div>
      </div>
      <p style={{ textAlign: "center" }}>
        Version: v3, date: 20-08-2025, time:6.00pm
      </p>
    </div>

    // <div className="admin-login-wrapper">
    //   <div className="admin-login-container">
    //     <div className="login-illustration">
    //       <img
    //         src={Admin}
    //         alt="Admin login illustration"
    //         className="login-image"
    //       />
    //     </div>

    //     <div className="login-form-container">
    //       <div className="login-header">
    //         <h2 className="login-title">Admin Portal</h2>
    //         <p className="login-subtitle">Sign in to your account</p>
    //       </div>

    //       <Formik
    //         initialValues={{
    //           emailPhone: "",
    //           password: "",
    //           rememberMe: false,
    //         }}
    //         validationSchema={validationSchema}
    //         onSubmit={handleLogin}
    //       >
    //         {({ values, handleChange, errors, touched }) => (
    //           <Form className="login-form">
    //             <div className="form-group">
    //               <TextField
    //                 fullWidth
    //                 label="Email or Phone Number"
    //                 name="emailPhone"
    //                 variant="outlined"
    //                 value={values.emailPhone}
    //                 onChange={handleChange}
    //                 error={touched.emailPhone && Boolean(errors.emailPhone)}
    //                 helperText={touched.emailPhone && errors.emailPhone}
    //                 className="form-input"
    //               />
    //               <p className="input-hint">
    //                 We'll never share your email with anyone else.
    //               </p>
    //             </div>

    //             <div className="form-group">
    //               <TextField
    //                 fullWidth
    //                 label="Password"
    //                 name="password"
    //                 type={showPassword ? "text" : "password"}
    //                 variant="outlined"
    //                 value={values.password}
    //                 onChange={handleChange}
    //                 error={touched.password && Boolean(errors.password)}
    //                 helperText={touched.password && errors.password}
    //                 className="form-input"
    //                 InputProps={{
    //                   endAdornment: (
    //                     <span
    //                       className="password-toggle"
    //                       onClick={togglePasswordVisibility}
    //                     >
    //                       {showPassword ? <VisibilityOff /> : <Visibility />}
    //                     </span>
    //                   ),
    //                 }}
    //               />
    //             </div>

    //             <div className="form-options">
    //               <FormControlLabel
    //                 control={
    //                   <Checkbox
    //                     name="rememberMe"
    //                     checked={values.rememberMe}
    //                     onChange={handleChange}
    //                     color="primary"
    //                   />
    //                 }
    //                 label="Remember me"
    //                 className="remember-me"
    //               />

    //               <Link
    //                 onClick={() => setOpenPopup(true)}
    //                 className="forgot-password"
    //               >
    //                 Forgot password?
    //               </Link>
    //             </div>

    //             <Button
    //               fullWidth
    //               variant="contained"
    //               type="submit"
    //               className="login-button"
    //               size="large"
    //             >
    //               Sign In
    //             </Button>
    //           </Form>
    //         )}
    //       </Formik>

    //       <ChangePasswordPopup
    //         open={openPopup}
    //         onClose={handlePopupClose}
    //         onSubmit={handlePopupSubmit}
    //       />
    //     </div>
    //   </div>
    // </div>
  );
}

export default AdminLogin;
