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
import { styled } from "@mui/material/styles";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  textAlign: "center",
  fontWeight: "bold",
  backgroundColor: theme.palette.primary.light,
  color: theme.palette.common.white,
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

function RejectedTable() {
  const jobs = [
    {
      jobId: "101",
      companyName: "TechCorp",
      jobRole: "Software Developer",
      scheduleDateTime: "2024-11-20 10:00 AM",
      status: "Scheduled",
      result: "Pending",
    },
    {
      jobId: "102",
      companyName: "Innovatech",
      jobRole: "Data Analyst",
      scheduleDateTime: "2024-11-22 02:00 PM",
      status: "Shortlisted",
      result: "Passed",
    },
    {
      jobId: "103",
      companyName: "GreenTech",
      jobRole: "UI/UX Designer",
      scheduleDateTime: "2024-11-25 11:30 AM",
      status: "Rejected",
      result: "Failed",
    },
  ];

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell>Job ID</StyledTableCell>
            <StyledTableCell>Company Name</StyledTableCell>
            <StyledTableCell>Job Role</StyledTableCell>
            <StyledTableCell>Schedule Date and Time</StyledTableCell>
            <StyledTableCell>Status</StyledTableCell>
            <StyledTableCell>Result</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {jobs.map((job) => (
            <StyledTableRow key={job.jobId}>
              <TableCell align="center">{job.jobId}</TableCell>
              <TableCell align="center">{job.companyName}</TableCell>
              <TableCell align="center">{job.jobRole}</TableCell>
              <TableCell align="center">{job.scheduleDateTime}</TableCell>
              <TableCell align="center">{job.status}</TableCell>
              <TableCell align="center">{job.result}</TableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default RejectedTable;
