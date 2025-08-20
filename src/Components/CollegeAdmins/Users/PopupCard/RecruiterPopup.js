import React from "react";
import "./PopupCard.css";

const PopupCard = ({ recruiter, onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <h2>Recruiter Details</h2>
          <button className="popup-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="popup-body">
          <div className="popup-section">
            <h4>Personal Information</h4>
            <p>
              <strong>Name:</strong> {recruiter.name || "Not Available"}
            </p>
            <p>
              <strong>Email:</strong> {recruiter.email || "Not Available"}
            </p>
            <p>
              <strong>Mobile:</strong> {recruiter.mobile_no || "Not Available"}
            </p>
            <p>
              <strong>Location:</strong> {recruiter.location || "Not Available"}
            </p>
            <p>
              <strong>Pincode:</strong> {recruiter.pincode || "Not Available"}
            </p>
          </div>
          <div className="popup-section">
            <h4>Company Information</h4>
            <p>
              <strong>Company Name:</strong>{" "}
              {recruiter.company_name || "Not Available"}
            </p>
            <p>
              <strong>Address:</strong>{" "}
              {recruiter.company_address || "Not Available"}
            </p>
            <p>
              <strong>Email:</strong>{" "}
              {recruiter.company_email || "Not Available"}
            </p>
            <p>
              <strong>Mobile:</strong>{" "}
              {recruiter.company_mobile || "Not Available"}
            </p>
            <p>
              <strong>Website:</strong>{" "}
              <a
                href={recruiter.company_website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {recruiter.company_website || "Not Available"}
              </a>
            </p>
          </div>
          <div className="popup-section">
            <h4>Other Details</h4>
            <p>
              <strong>Recruiter ID:</strong>{" "}
              {recruiter.recruiter_id || "Not Available"}
            </p>
            <p>
              <strong>User Type:</strong>{" "}
              {recruiter.user_type || "Not Available"}
            </p>
            <p>
              <strong>Reason:</strong> {recruiter.reason || "Not Provided"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupCard;
