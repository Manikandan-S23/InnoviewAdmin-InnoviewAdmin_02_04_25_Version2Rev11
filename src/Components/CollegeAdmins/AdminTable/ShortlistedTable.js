import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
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

function ShortlistedTable() {
  const jobs = [
    {
      jobId: "101",
      companyName: "TechCorp",
      jobRole: "Software Developer",
      status: "Accepted",
    },
    {
      jobId: "102",
      companyName: "Innovatech",
      jobRole: "Data Analyst",
      status: "Not Accepted",
    },
    {
      jobId: "103",
      companyName: "GreenTech",
      jobRole: "UI/UX Designer",
      status: "Accepted",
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
            <StyledTableCell>Offer Letter</StyledTableCell>
            <StyledTableCell>Status (Accepted or Not)</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {jobs.map((job) => (
            <StyledTableRow key={job.jobId}>
              <TableCell align="center">{job.jobId}</TableCell>
              <TableCell align="center">{job.companyName}</TableCell>
              <TableCell align="center">{job.jobRole}</TableCell>
              <TableCell align="center">
                <Button>View</Button>
              </TableCell>
              <TableCell align="center">{job.status}</TableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ShortlistedTable;
