import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Tabs,
  Tab,
  Typography,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./CandidateTable.css";
import { DataGrid } from "@mui/x-data-grid";
import InviteCandidateTable from "./InviteCandidateTable";

function InviteCandidates() {
  const nav = useNavigate();

  const handleViewClick = () => {
    nav("/candidate-details");
  };

  const uninvitedCandidates = [
    {
      resumeID: "1",
      uploadedResume: "Mike Ross",
      contact: "103",
      email: "machinelearning@example.com",
    },
    {
      resumeID: "2",
      uploadedResume: "Rachel Green",
      contact: "104",
      email: "uxdesign@example.com",
    },
  ];

  const handleSendEmail = (resumeID) => {
    // Logic to handle sending email to the candidate
    console.log("Send email to resumeID:", resumeID);
  };

  return (
    <>
      <div className="admin-dashboard-content-wrapper">
        {uninvitedCandidates.length > 0 ? (
          <InviteCandidateTable />
        ) : (
          <Box>
            <Typography variant="body2" color="info" align="center">
              No candidates available, please upload resume to invite them
            </Typography>
          </Box>
        )}
      </div>
    </>
  );
}

const candidateInviteTable = () => {
  const columns = [];
};

export default InviteCandidates;
