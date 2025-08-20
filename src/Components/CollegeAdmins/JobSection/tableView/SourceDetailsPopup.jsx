import React from "react";
import "../../Users/PopupCard/PopupCard.css";
import { Link, Typography } from "@mui/material";

const jobBaseLink = "https://hiring.innotrat.in/job-details";

const SourceDetailsPopup = ({ source, onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <Typography variant="h6" color="primary">
            Source Details
          </Typography>
          <button className="popup-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="popup-body">
          <div className="popup-section">
            <p>
              <strong>JID:</strong> {source.job_id || "Not Available"}
            </p>
            <p>
              <strong>Source:</strong> {source.source_by || "Not Available"}
            </p>
            <p>
              <strong>No.of.Openings:</strong>{" "}
              {source.no_of_openings || "Not Available"}
            </p>
            <p>
              <strong>posted by:</strong> {source.postedBy || "Not Available"}
            </p>
            <p>
              <strong>Posted by email:</strong>{" "}
              {source.email || "Not Available"}
            </p>

            <p>
              <strong>Posted on:</strong> {source.postedOn || "Not Available"}
            </p>

            <p>
              <strong>Ad Type:</strong> {source.posting_type || "Not Available"}
            </p>

            <p>
              <strong>Promotion Type:</strong> Paid
            </p>

            <p>
              <strong>Job link:</strong>{" "}
              <Link href={`${jobBaseLink}/${source.job_id}`} target="_blank">
                {`${jobBaseLink}/${source.job_id}`}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SourceDetailsPopup;
