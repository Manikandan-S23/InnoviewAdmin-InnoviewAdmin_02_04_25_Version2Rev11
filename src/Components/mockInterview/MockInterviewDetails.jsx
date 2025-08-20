import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import Header from "../../Header/Header";
// import "./Schedule.css";
// import Cookies from "js-cookie";
import FolderCopyIcon from "@mui/icons-material/FolderCopy";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import Pagination from "@mui/material/Pagination";
import moment from "moment";
import axios from "axios";
import { toast } from "react-toastify";
import "./InterviewDetails.css";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { formatPhoneNumber } from "../../Utils";
import API_URLS from "../../config";
import Status from "./Status";
import InterviewScoreCard from "../score/InterviewScoreCard";
import Loader from "../loader/CircularIndeterminate";

const MockInterviewDetails = ({ candidateId, candidateName }) => {
  const navigate = useNavigate();
  const [interviewData, setInterviewData] = useState([]);
  const [status, setStatus] = useState({
    open: false,
    interviewId: null,
  });
  const [mockData, setMockData] = useState({});
  const [mockToken, setMockToken] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const [loading, setLoading] = useState(false);

  // const usertoken = Cookies.get("token");
  // const headers = {
  //   headers: { authorization: `${usertoken}` },
  // };

  const getInterviews = async () => {
    try {
      setLoading(true);
      const res = await axios.post("https://api1.innotrat.in/login", {
        mobile_number: "919876543210",
        password: "Test@123",
      });

      console.log(res);

      if (res?.data) {
        setMockToken(res.data.token);
      }

      if (res.data.token) {
        const response = await axios.get(
          `${API_URLS.InnoviewBaseUrl}/api/meetings/schedule`,
          { headers: { authorization: res.data.token } }
        );

        console.log("response data", response.data);

        const candidateData = response.data.filter(
          (candidate) => candidate.userId === candidateId
        );

        console.log(candidateData);

        setInterviewData(candidateData.reverse());
      }
    } catch (error) {
      console.error("Error fetching interview data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToken = async () => {
    try {
      const response = await axios.post();
    } catch (error) {}
  };

  useEffect(() => {
    getInterviews();
  }, []);

  const handleStatus = (interviewId) => {
    console.log("interview id:", interviewId);

    const data = interviewData.find((data) => data._id === interviewId);

    setStatus({
      open: !status.open,
      interviewId,
    });
    setMockData(data);
  };

  const handleClose = () => {
    setStatus({ open: false, interviewId: null });
  };

  // const handleJoinMeeting = async (id) => {
  //   try {
  //     localStorage.setItem("interviewId", id);
  //     const data = { data: id };
  //     const response = await axios.post(
  //       `${API_URLS.InnoviewBaseUrl}/api/meetings/conflicts`,
  //       data,
  //       headers
  //     );

  //     if (response.data.success) {
  //       navigate(`/interview/${response.data.token}`);
  //     } else {
  //       toast.warning(response.data.message || "An error occurred");
  //     }
  //   } catch (error) {
  //     toast.warning(
  //       error.response ? error.response.data.message : error.message
  //     );
  //   }
  // };

  const isJoinButtonDisabled = (scheduledDate, scheduledTime, attended) => {
    const currentTime = moment();
    const interviewTime = moment(
      `${scheduledDate} ${scheduledTime}`,
      "YYYY-MM-DD HH:mm"
    );
    return currentTime.isAfter(interviewTime.add(1, "hours")) || attended;
  };

  // Pagination logic
  const handleChangePage = (event, value) => {
    setCurrentPage(value);
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = interviewData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const totalEntries = interviewData.length;
  const endIndex =
    startIndex + paginatedData.length > totalEntries
      ? totalEntries
      : startIndex + itemsPerPage;

  return (
    <div className="interview-details">
      {/* <Header /> */}
      <div
        className="interview-header"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          width: "94%",
          marginBottom: "20px",
        }}
      >
        <h1 className="interview-title">Interview Details</h1>
      </div>

      <TableContainer
        className="table-container"
        sx={{ borderRadius: "8px", width: "100%" }}
      >
        <Table sx={{ backgroundColor: "#f9f9f9" }} aria-label="styled table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              {[
                "S.No.",
                "Interview ID",
                "Interview Type",
                "Date",
                "Time",
                "is Attended?",
                // "HR Details",
                // "Contact Details",
                "Result",
                // "Status",
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontSize: "14px",
                    textAlign: "center",
                    color: "#fff",
                    fontWeight: "bold",
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Loader />
                </TableCell>
              </TableRow>
            ) : paginatedData.length > 0 ? (
              paginatedData.map((interview, i) => (
                <TableRow
                  key={i}
                  sx={{ "&:hover": { backgroundColor: "#f1f1f1" } }}
                >
                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {startIndex + i + 1}
                  </TableCell>
                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {interview._id}
                  </TableCell>
                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {interview.jobId || startIndex + i + 1}
                  </TableCell>
                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {interview.scheduledDate}
                  </TableCell>
                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {interview.scheduledTime}
                  </TableCell>

                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {interview.Question.length === 0 ? "No" : "Yes"}
                  </TableCell>
                  {/* <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    HR
                  </TableCell> */}
                  {/* <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    {formatPhoneNumber(interview.mobile_number)}
                  </TableCell> */}
                  <TableCell sx={{ fontSize: "14px", textAlign: "center" }}>
                    <Button
                      onClick={() => handleStatus(interview._id)}
                      // disabled={interview.Question.length === 0}
                    >
                      <FolderCopyIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <h2>No Data Found</h2>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {totalEntries > 0 && (
        <div className="pagination-info">
          <p>
            Showing {startIndex + 1}–{endIndex} of {totalEntries} entries
          </p>
        </div>
      )}

      {interviewData.length > itemsPerPage && (
        <Pagination
          count={Math.ceil(interviewData.length / itemsPerPage)}
          page={currentPage}
          onChange={handleChangePage}
          sx={{
            margin: "20px auto",
            display: "flex",
            justifyContent: "center",
          }}
        />
      )}

      {status.open && (
        <InterviewScoreCard
          close={handleClose}
          open={status}
          questionData={mockData.Question}
          candidateName={candidateName}
          mockData={mockData}
        />
      )}

      {/* {status.open && (
        <Status
          close={handleClose}
          open={status}
          // Interview_id={status.interviewId}
          mockData={mockData}
          candidateName={candidateName}
        />
      )} */}
    </div>
  );
};

export default MockInterviewDetails;
