import React from "react";
import "../../Users/PopupCard/PopupCard.css";
import { Link, Typography } from "@mui/material";
import { formatMobileNumber } from "../../../../Utils";

const CandidateProfilePopup = ({ candidateProfile, onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <Typography variant="h6" color="primary">
            Candidate Profile
          </Typography>
          <button className="popup-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="popup-body">
          <div className="popup-section">
            <h4>Personal Information</h4>
            <p>
              <strong>Name:</strong> {candidateProfile.name || "Not Available"}
            </p>
            <p>
              <strong>Contact:</strong>{" "}
              {formatMobileNumber(candidateProfile.mobile_number) || "Not Available"}
            </p>
            <p>
              <strong>Email:</strong>{" "}
              {candidateProfile.email || "Not Available"}
            </p>
            <p>
              <strong>Location:</strong>{" "}
              {candidateProfile.phoneNumber || "Not Available"}
            </p>
            <p>
              <strong>Willing to relocate:</strong>{" "}
              {candidateProfile.companyName || "Not Available"}
            </p>

            <p>
              <strong>Resume Link:</strong>{" "}
              <Link href={`${candidateProfile.website}`} target="_blank">
                {`${candidateProfile.website}`}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfilePopup;
