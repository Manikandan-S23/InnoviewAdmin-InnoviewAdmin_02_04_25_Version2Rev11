import React, { useState } from "react";
import "./Feedback.css";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ScheduleInterview from "../AdminTable/ScheduleTable";
import RejectedTable from "../AdminTable/RejectedTable";
import ShortlistedTable from "../AdminTable/ShortlistedTable";

function Feedback() {
  const [activeTab, setActiveTab] = useState("shortlisted"); // Default tab
  const nav = useNavigate();

  const renderTable = () => {
    switch (activeTab) {
      case "shortlisted":
        return <ShortlistedTable />;
      case "rejected":
        return <RejectedTable />;
      case "scheduled":
        return <ScheduleInterview />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="feedback-wrapper">
        {/* Back Button */}
        <div className="back-btn-admin">
          <Button onClick={() => nav(-1)}>Back</Button>
        </div>

        {/* Candidate Information */}
        <div className="candidate-info-wrapper">
          <div className="candidate-info">
            <div className="header-info-title">Candidate</div>
          </div>
          <div className="candidate-details">
            <div>Name</div>
            <div>Roll No</div>
            <div>Department</div>
            <div>Job Role</div>
            <div>Location</div>
          </div>
        </div>

        {/* Table Tabs */}
        <div className="table-tabs">
          <div className="table-contents">
            <div
              className={`table-title ${
                activeTab === "shortlisted" ? "active" : ""
              }`}
              onClick={() => setActiveTab("shortlisted")}
            >
              Shortlisted
            </div>
            <div
              className={`table-title ${
                activeTab === "rejected" ? "active" : ""
              }`}
              onClick={() => setActiveTab("rejected")}
            >
              Attended
            </div>
            <div
              className={`table-title ${
                activeTab === "scheduled" ? "active" : ""
              }`}
              onClick={() => setActiveTab("scheduled")}
            >
              Scheduled
            </div>
          </div>

          {/* Table Content */}
          <div className="tables-wrapper">{renderTable()}</div>
        </div>
      </div>
    </>
  );
}

export default Feedback;
