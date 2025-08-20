import React, { useState } from "react";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import BusinessIcon from "@mui/icons-material/Business";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function AdminSignup() {
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [activeStep, setActiveStep] = useState(0);
  const steps = ["Personal details", "Institude details"];
  const navigate = useNavigate();
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    username: Yup.string().required("Username is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    mobile_no: Yup.string().required("Phone number is required"),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters long")
      .matches(
        /^(?=.*[A-Z])/,
        "Password must contain at least one uppercase letter"
      )
      .matches(/^(?=.*\d)/, "Password must contain at least one number")
      .matches(
        /^(?=.*[@$!%*?&])/,
        "Password must contain at least one special character"
      ),
    company_name: Yup.string().required("Institude name is required"),
    location: Yup.string().required("Location is required"),
    company_email: Yup.string()
      .email("Invalid email format")
      .required("Institude email is required"),
    company_website: Yup.string()
      .url("Invalid website URL")
      .required("Institude website is required"),
    company_mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Institude phone number is required"),
  });

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const nextStep = () => {
    setStep((prevStep) => prevStep + 1);
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const prevStep = () => {
    setStep((prevStep) => prevStep - 1);
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSignup = async (values) => {
    console.log(values, "values");
  };

  const getStepIcon = (index) => {
    return index === 0 ? <AccountCircleIcon /> : <BusinessIcon />;
  };

  return (
    <div className="recruiters-form-wrapper">
      <div className="stepper-wrapper">
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => (
            <Step key={index}>
              <StepLabel
                StepIconComponent={() => getStepIcon(index)}
                sx={{
                  "& .MuiStepLabel-label": {
                    fontSize: "14px",
                    color:
                      activeStep === index
                        ? "lightgray"
                        : index < activeStep
                        ? "blue"
                        : "black",
                  },
                  "& .MuiStepIcon-root": {
                    color:
                      activeStep === index
                        ? "lightgray"
                        : index < activeStep
                        ? "blue"
                        : "gray",
                  },
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </div>

      <Formik
        initialValues={{
          name: "",
          username: "",
          mobile_no: "",
          email: "",
          password: "",
          company_name: "",
          company_email: "",
          company_website: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSignup}
      >
        {({ errors, touched }) => (
          <Form className="signup-form">
            {step === 1 && (
              <>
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
                  <label
                    className="signup-recruitment-label"
                    htmlFor="username"
                  >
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
                  <label
                    className="signup-recruitment-label"
                    htmlFor="mobile_no"
                  >
                    Phone number
                  </label>
                  <Field
                    type="number"
                    name="mobile_no"
                    className="signup-recruitment-input"
                    placeholder="Enter Phone No"
                  />
                  {errors.mobile_no && touched.mobile_no && (
                    <div className="error">{errors.mobile_no}</div>
                  )}
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="password"
                  >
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

                <div className="button-section">
                  <Button
                    className="next-button"
                    type="button"
                    onClick={nextStep}
                    variant="contained"
                  >
                    Next
                  </Button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="company_name"
                  >
                    Institude Name
                  </label>
                  <Field
                    type="text"
                    name="company_name"
                    className="signup-recruitment-input"
                    placeholder="Enter Company Name"
                  />
                  {errors.company_name && touched.company_name && (
                    <div className="error">{errors.company_name}</div>
                  )}
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="company_website"
                  >
                    Institude Website
                  </label>
                  <Field
                    type="text"
                    name="company_website"
                    className="signup-recruitment-input"
                    placeholder="Enter Company Website URL"
                  />
                  {errors.company_website && touched.company_website && (
                    <div className="error">{errors.company_website}</div>
                  )}
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="company_email"
                  >
                    Institude Email
                  </label>
                  <Field
                    type="email"
                    name="company_email"
                    className="signup-recruitment-input"
                    placeholder="Enter Company Email"
                  />
                  {errors.company_email && touched.company_email && (
                    <div className="error">{errors.company_email}</div>
                  )}
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="company_mobile"
                  >
                    Institude Phone Number
                  </label>
                  <Field
                    type="text"
                    name="company_mobile"
                    className="signup-recruitment-input"
                    placeholder="Enter Company Phone Number"
                  />
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="companyAddress"
                  >
                    Institude Address
                  </label>
                  <Field
                    type="text"
                    name="company_address"
                    className="signup-recruitment-input"
                    placeholder="Enter Company Address"
                  />
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="companyLocation"
                  >
                    Institude Location
                  </label>
                  <Field
                    type="text"
                    name="location"
                    className="signup-recruitment-input"
                    placeholder="Enter Company Location"
                  />
                </div>

                <div className="form-group">
                  <label className="signup-recruitment-label" htmlFor="pincode">
                    Pincode
                  </label>
                  <Field
                    type="text"
                    name="pincode"
                    className="signup-recruitment-input"
                    placeholder="Enter Pincode"
                  />
                </div>

                <div className="form-group">
                  <label
                    className="signup-recruitment-label"
                    htmlFor="reasonForSignup"
                  >
                    Reason for Signup
                  </label>
                  <Field
                    as="textarea"
                    name="reasonForSignup"
                    rows={5}
                    className="signup-recruitment-textarea"
                    placeholder="Enter reason for signing up"
                  />
                </div>

                <div className="step2-button-section">
                  <Button
                    className="step2-button step2-back-button"
                    type="button"
                    sx={{ fontSize: 14 }}
                    onClick={prevStep}
                    variant="outlined"
                  >
                    Back
                  </Button>
                  <Button
                    className="step2-button sign-up"
                    sx={{ fontSize: 14 }}
                    type="submit"
                    variant="contained"
                  >
                    Sign Up
                  </Button>
                </div>
              </>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default AdminSignup;
