import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TablePagination,
} from "@mui/material";
import "./UsersType.css";
import { INNO_API1 } from "../../../Global";
import API_URLS from "../../../config";
import axios from "axios";
import { toast } from "react-toastify";
import { formatMobileNumber } from "../../../Utils";
import CandidatePopup from "./PopupCard/CandidatePopup";
import MockInterviewDialog from "../../mockInterview/MockInterviewDialog";
import { useNavigate } from "react-router-dom";

import Loader from "../../loader/CircularIndeterminate";
import ResumeViewer from "./ResumeViewer";

function Candidates() {
  const formatMobileNumber = (number) => {
    if (!number) return "N/A"; // or return ""; or return number directly if that's preferred
    return number.toString().replace(/(\d{5})(\d{5})/, "$1 $2");
  };

  const [candidates, setCandidates] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // handle jobseeker popup open

  const handlePopupOpen = (id) => {
    setIsPopupOpen((prev) => !prev);
    setSelectedCandidateId(id);
  };

  // handle jobseeker popup close
  const handlePopupClose = () => {
    setIsPopupOpen(false);
    setSelectedCandidateId(null);
  };

  // Fetch all users from the API
  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${INNO_API1}/get_all_users`);
      console.log("Fetch all user:", response);
      if (response.status === 200 || response.status === 201) {
        setCandidates(response.data.data);
        setLoading(false);
        toast.success("All users fetched");
      }
    } catch (error) {
      console.error("Error fetching users:", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchAllUsers();
  }, []);

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <div className="recruiter-table-wrapper">
      <div className="recruiter-header">
        <div className="recruiter-title">Registered Candidates</div>
        <div className="recruiter-length">{candidates?.length}</div>
      </div>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: "100%" }} aria-label="candidates table">
          {/* Table header */}
          <TableHead>
            <TableRow sx={{ backgroundColor: "#4e342e" }}>
              {" "}
              {/* Dark Brown */}
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                S.NO
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                ID
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Name
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Resume
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Phone No
              </TableCell>
              {/* <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Interviews Attended
              </TableCell> */}
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                All Interviews
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          {/* Table body */}
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Loader />
                </TableCell>
              </TableRow>
            ) : null}
            {candidates
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((candidate, index) => (
                <TableRow
                  key={candidate._id}
                  sx={{
                    "&:hover": { backgroundColor: "#f1f1f1" }, // Hover effect
                  }}
                >
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">{candidate._id}</TableCell>
                  <TableCell align="center">
                    {/* {candidate?.name.length <= 30
                      ? candidate?.name
                      : "Wrong name given"} */}
                    {candidate?.name && candidate.name.length <= 30
                      ? candidate.name
                      : "Wrong name given"}
                  </TableCell>
                  <ResumeViewer
                    resumeUrl={`${API_URLS.InnoviewResumeUrl}/${candidate.resume}`}
                    candidate={candidate}
                  />
                  <TableCell align="center">
                    {formatMobileNumber(candidate?.mobile_number)}
                  </TableCell>
                  {/* <TableCell align="center">
                    {candidate.interviewStatus?.length || 0}
                  </TableCell> */}

                  <TableCell align="center">
                    {/* <Button onClick={() => navigate("/mock-interview")}> */}
                    <MockInterviewDialog
                      candidateId={candidate._id}
                      candidateName={candidate.name}
                    />
                    {/* </Button> */}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handlePopupOpen(candidate._id)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[50, 250, 500, 600]}
          component="div"
          count={candidates.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* popup open for view jobseeker details */}
      {isPopupOpen && (
        <CandidatePopup
          selectedCandidateId={selectedCandidateId}
          onClose={handlePopupClose}
        />
      )}
    </div>
  );
}

export default Candidates;
