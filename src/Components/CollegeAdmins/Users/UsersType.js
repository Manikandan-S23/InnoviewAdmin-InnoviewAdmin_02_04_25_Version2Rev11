import React, { useState } from "react";
import "./UsersType.css";
import { Tabs, Tab, Box } from "@mui/material";
import RecruitersTable from "./RecruitersTable";
import Candidates from "./Candidates";

function UsersType() {
  const [activeTab, setActiveTab] = useState(0); // Track active tab

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <div className="userTypes-wrapper">
      {/* Tabs for navigation */}
      <Box
        className="header-type"
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          aria-label="user type tabs"
          centered={false} // Disable centering to allow custom alignment
          sx={{
            display: "flex",
            justifyContent: "flex-end", // Align tabs to the right
          }}
        >
          <Tab label="RECRUITERS" />
          <Tab label="JOB SEEKERS" />
        </Tabs>
      </Box>

      {/* Content based on the active tab */}
      <Box className="userTypes-body-content" sx={{ marginTop: "20px" }}>
        {activeTab === 0 && (
          <div>
            <RecruitersTable />
          </div>
        )}
        {activeTab === 1 && (
          <div>
            <Candidates />
          </div>
        )}
      </Box>
    </div>
  );
}

export default UsersType;
