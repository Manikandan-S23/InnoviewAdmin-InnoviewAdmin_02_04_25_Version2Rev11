import React, { useCallback, useEffect, useState } from "react";
import "./PopupCard.css";
import { baseUrl } from "../../../../Global";
import axios from "axios";
import { toast } from "react-toastify";
import { formatMobileNumber } from "../../../../Utils";

const PopupCard = ({ selectedCandidateId, onClose }) => {
  const [candidate, setCandidate] = useState(null);

  // Fetches selected candidate information
  const fetchCandidate = useCallback(async () => {
    try {
      const response = await axios.post(
        `${baseUrl}/user/profile`,
        {
          userId: selectedCandidateId,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      setCandidate(response.data.profile); // Set fetched candidate data to state
      toast.success("Candidate details fetched successfully");
    } catch (error) {
      console.error("Error fetching candidate:", error.message);
      toast.error("Failed to fetch candidate details.");
    }
  }, [selectedCandidateId]);

  // Trigger fetchCandidate on component mount or when selectedCandidateId changes
  useEffect(() => {
    if (selectedCandidateId) {
      fetchCandidate();
    }
  }, [fetchCandidate, selectedCandidateId]);

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <h2>Candidate's Details</h2>
          <button className="popup-close" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="popup-body">
          <div className="popup-section">
            <h4>Personal Information</h4>
            <p>
              <strong>Name:</strong> {candidate?.name || "Not Available"}
            </p>
            <p>
              <strong>Mobile:</strong>{" "}
              {candidate?.mobile_number
                ? formatMobileNumber(candidate.mobile_number)
                : "Not Available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupCard;
