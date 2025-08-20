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
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Select,
  MenuItem,
  TextField,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./CandidateTable.css";
import InvitedCandidateTable from "./InvitedCandidateTable";

function InvitedCandidates() {
  const [open, setOpen] = useState(false); // State for popup
  const [selectedName, setSelectedName] = useState(""); // State for selected name
  const [statusMessage, setStatusMessage] = useState(""); // State for status message
  const nav = useNavigate();

  const handleViewClick = () => {
    setOpen(true); // Open the popup
  };

  const handleClose = () => {
    setOpen(false); // Close the popup
  };

  const handleNameChange = (event) => {
    setSelectedName(event.target.value); // Update the selected name
  };

  const handleStatusMessageChange = (event) => {
    setStatusMessage(event.target.value); // Update the status message
  };

  const invitedCandidates = [
    {
      resumeID: "1",
      name: "John Doe",
      rollNo: "101",
      interviews: 3,
      statusDate: "2025-01-03",
      details: "View",
    },
    {
      resumeID: "2",
      name: "Jane Smith",
      rollNo: "102",
      interviews: 2,
      statusDate: "2025-01-02",
      details: "View",
    },
  ];

  const dropdownNames = [
    "Sravya",
    "Sathya",
    "Prasanta",
    "Arushi",
    "Krishna",
    "Dharasree",
  ];

  return (
    <>
      <InvitedCandidateTable />
    </>
  );
}

export default InvitedCandidates;
