import React, { useState } from "react";
import {
  Tabs,
  Tab,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./CandidateTable.css";
import InviteCandidates from "./InviteCandidates";
import InvitedCandidates from "./InvitedCandidates";
import InvitedClients from "./InvitedClients";
import { HOSTED_API } from "../../../Global";
import { toast } from "react-toastify";
import axios from "axios";
import MultipleFilesUpload from "./MultipleFilesUpload";
import Dashboard from "./Dashboard";

const AdminDashboardContent = () => {
  const [activeTab, setActiveTab] = useState(0); // State to manage the active tab
  const [openPopup, setOpenPopup] = useState(false); // State to control popup visibility
  const [resumeFile, setResumeFile] = useState(null); // State to store uploaded resume file
  const nav = useNavigate();

  const handleViewClick = () => {
    nav("/candidate-details");
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const handleUploadClick = async () => {
    try {
      // Create FormData and append the file
      const formData = new FormData();
      formData.append("file", resumeFile);

      // Make POST request
      const response = await axios.post(
        `${HOSTED_API}/resume_extractor`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type
            Role: "internaluser",
          },
        }
      );

      // console.log('Response:', response.data); // Log the response data
      if (response.status == 200 || response.status == 201) {
        toast.success("File upload successfully");
        setActiveTab(0);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      // Handle the error appropriately
    }

    setOpenPopup(false); // Close the popup after uploading
  };

  return (
    <div className="admin-dashboard-content-wrapper">
      {/* Conditionally display upload button based on activeTab */}
      {/* {activeTab === 1 && (
        <div className="upload-resume-popup">
          <div className="header-candidate">Invite Candidate</div>
          <Button variant="contained" onClick={() => setOpenPopup(true)}>
            + Upload Resume
          </Button>
        </div>
      )} */}

      {}
      <Dashboard />
  
      {/* Tabs for Invited and Uninvited Candidates */}
      <Tabs
        value={activeTab}
        onChange={(e, newValue) => setActiveTab(newValue)}
        indicatorColor="primary"
        textColor="primary"
        centered
      >
        <Tab label="Invited Candidates" />
        <Tab label="Invite Candidates" />
        {/* <Tab label="Invited Clients" /> */}
      </Tabs>

      {/* Render appropriate component based on activeTab */}
      {activeTab === 0 && <InvitedCandidates />}

      {activeTab === 1 && <InviteCandidates />}

      {/* {activeTab === 2 && <InvitedClients />} */}

      {/* Popup for uploading resume */}
      <Dialog
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        maxWidth="sm" // Set maxWidth to 'sm' for smaller screens or 'lg' for larger
        fullWidth // Makes dialog full width
      >
        <DialogTitle style={{ fontSize: "1.5rem", textAlign: "center" }}>
          Upload Resume
        </DialogTitle>
        <DialogContent>
          <input
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            style={{ width: "100%", marginBottom: "10px" }}
          />
          {resumeFile && <p>Selected File: {resumeFile.name}</p>}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPopup(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleUploadClick}
            disabled={!resumeFile}
          >
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AdminDashboardContent;
