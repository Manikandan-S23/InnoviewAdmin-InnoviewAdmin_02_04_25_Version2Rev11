import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

function ScheduleTable() {
  // Sample data for the table
  const jobs = [
    {
      jobId: "101",
      companyName: "TechCorp",
      jobRole: "Software Developer",
      scheduleDateTime: "2024-11-20 10:00 AM",
      status: "Scheduled",
    },
    {
      jobId: "102",
      companyName: "Innovatech",
      jobRole: "Data Analyst",
      scheduleDateTime: "2024-11-22 02:00 PM",
      status: "Shortlisted",
    },
    {
      jobId: "103",
      companyName: "GreenTech",
      jobRole: "UI/UX Designer",
      scheduleDateTime: "2024-11-25 11:30 AM",
      status: "Rejected",
    },
  ];

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            {/* Header cells */}
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", color: "#3f51b5" }}
            >
              Job ID
            </TableCell>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", color: "#3f51b5" }}
            >
              Company Name
            </TableCell>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", color: "#3f51b5" }}
            >
              Job Role
            </TableCell>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", color: "#3f51b5" }}
            >
              Schedule Date and Time
            </TableCell>
            <TableCell
              align="center"
              sx={{ fontWeight: "bold", color: "#3f51b5" }}
            >
              Status
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {jobs.map((job) => (
            <TableRow
              key={job.jobId}
              sx={{
                "&:hover": {
                  backgroundColor: "#f0f0f0", // Hover effect
                  cursor: "pointer",
                },
              }}
            >
              {/* Data cells */}
              <TableCell align="center">{job.jobId}</TableCell>
              <TableCell align="center">{job.companyName}</TableCell>
              <TableCell align="center">{job.jobRole}</TableCell>
              <TableCell align="center">{job.scheduleDateTime}</TableCell>
              <TableCell align="center">{job.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ScheduleTable;
