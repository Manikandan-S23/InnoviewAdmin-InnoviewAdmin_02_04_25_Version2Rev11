import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import { Button, Typography, Box, TableBody } from "@mui/material";
import {
  formatMobileNumber,
  calculateCandidateScore,
  getResults,
} from "../../../../Utils";
import axios from "axios";
import { baseUrl } from "../../../../Global";
import { useEffect, useState } from "react";
import InterviewScoreCard from "../../../score/InterviewScoreCard";
import moment from "moment/moment";
import { render } from "@testing-library/react";
import CandidateProfilePopup from "./CandidateProfilePopup";
import {
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Table,
  TablePagination,
} from "@mui/material";
import Loader from "../../../loader/CircularIndeterminate";

const PassedCandidates = ({ selectedCandidates }) => {
  const [rows, setRows] = useState([]);
  const [viewScoreCard, setViewScoreCard] = useState(false);
  const [scoreCardData, setScoreCardData] = useState(null);
  const [openProfile, setOpenProfile] = useState(null);
  const [candidateProfile, setCandidateProfile] = useState(null);
  const [interviewData, setInterviewData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Handle pagination changes
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to the first page
  };

  const handleViewScoreCardClick = () => {
    setViewScoreCard(true);
  };

  const handleCloseScoreCard = () => {
    setViewScoreCard(false);
  };

  const getCandidateInformation = async (candidateId) => {
    try {
      const response = await axios.post(
        `${baseUrl}/user/profile`,
        {
          userId: candidateId,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data.profile.name;
    } catch (error) {
      console.log("Error details:", error.response.data.message);
    }
  };

  const fetchRows = async () => {
    try {
      setLoading(true);
      const rows = await Promise.all(
        selectedCandidates?.applicants?.map(async (candidate) => {
          const candidateName =
            (await getCandidateInformation(candidate.userId)) || "NA";

          if (!candidate.email) candidate.email = "NA";

          let result = calculateCandidateScore(candidate);

          result = getResults(result.finalScore.toFixed(2));

          return { ...candidate, name: candidateName, result };
        })
      );

      setRows(rows.filter((row) => row.result === "Passed") || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const tableHeaderFields = [
    "Name",
    "Profile",
    "Interview Scheduled On",
    "Result",
    "View Result",
  ];

  // Paginated data
  const paginatedCandidates = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
          }}
        >
          <Loader />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                {tableHeaderFields.map((header, index) => (
                  <TableCell
                    key={index}
                    sx={{
                      fontWeight: "bold",
                      color: "white",
                      textAlign: "center",
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedCandidates.length > 0 ? (
                paginatedCandidates.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell sx={{ textAlign: "center" }}>
                      {row.name}
                    </TableCell>
                    <TableCell sx={{ textAlign: "center" }}>
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => {
                          setCandidateProfile(row);
                          setOpenProfile(true);
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                    <TableCell sx={{ textAlign: "center" }}>
                      {moment(
                        `${row.scheduledDate} ${row.scheduledTime}`
                      ).format("YYYY-MM-DD h:mm a")}
                    </TableCell>
                    <TableCell sx={{ textAlign: "center" }}>
                      <Typography
                        variant="body2"
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          height: "100%",
                          width: "100%",
                          textAlign: "center",
                          color: row.result === "Passed" ? "green" : "red",
                        }}
                      >
                        {row.result}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ textAlign: "center" }}>
                      <Button
                        onClick={() => {
                          handleViewScoreCardClick();
                          setScoreCardData(row.Question);
                          setInterviewData(row);
                        }}
                      >
                        View and download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={tableHeaderFields.length}
                    sx={{ textAlign: "center" }}
                  >
                    <Typography>No passed candidates</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <TablePagination
            rowsPerPageOptions={[5, 15, 50, 250, 500]}
            component="div"
            count={rows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>
      )}

      {viewScoreCard && (
        <InterviewScoreCard
          open={handleViewScoreCardClick}
          close={handleCloseScoreCard}
          questionData={scoreCardData}
          mockData={interviewData}
        />
      )}

      {openProfile && (
        <CandidateProfilePopup
          open={openProfile}
          onClose={() => setOpenProfile(false)}
          candidateProfile={candidateProfile}
        />
      )}
    </>
  );
};

export default PassedCandidates;
