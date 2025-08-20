import React from "react";
import "../../Users/PopupCard/PopupCard.css";
import { Link, Typography } from "@mui/material";

const jobBaseLink = "https://hiring.innotrat.in/job-details";

const ClientDetailsPopup = ({ client, onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <Typography variant="h6" color="primary">
            client Details
          </Typography>
          <button className="popup-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="popup-body">
          <div className="popup-section">
            <p>
              <strong>Name:</strong> {client.name || "Not Available"}
            </p>
            <p>
              <strong>Email:</strong> {client.email || "Not Available"}
            </p>
            <p>
              <strong>Phone No:</strong> {client.phoneNumber || "Not Available"}
            </p>
            <p>
              <strong>Company name:</strong>{" "}
              {client.companyName || "Not Available"}
            </p>

            <p>
              <strong>Website:</strong>{" "}
              <Link href={`${client.website}`} target="_blank">
                {`${client.website}`}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDetailsPopup;
