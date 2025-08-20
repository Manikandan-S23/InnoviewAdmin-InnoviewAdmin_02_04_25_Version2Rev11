import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import axios from "axios";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import "./InterviewScoreCard.css";
import { jsPDF } from "jspdf";
import "jspdf-autotable"; // Optional for table-specific features

const InterviewScoreCard = ({
  close,
  questionData,
  open,
  mockData,
  candidateName,
}) => {
  // console.log(questionData, "questionData");
  const [showTotalTable, setShowTotalTable] = useState(false);
  const navigate = useNavigate();

  const convertTo12HourFormat = (time) => {
    const [hour, minute] = time.split(":");
    const hourInt = parseInt(hour, 10);
    const minuteInt = parseInt(minute, 10);
    const ampm = hourInt >= 12 ? "PM" : "AM";
    const adjustedHour = hourInt % 12 || 12; // Convert 0 to 12 for 12 AM
    return `${adjustedHour}:${
      minuteInt < 10 ? `0${minuteInt}` : minuteInt
    } ${ampm}`;
  };

  console.log("Mock Data", mockData);

  const downloadPDF = () => {
    const pdf = new jsPDF();

    // Add Title
    pdf.setFont("helvetica", "bold"); // Set a clear and bold font for the title
    pdf.setFontSize(18);
    pdf.text("Interview Details", 14, 20); // Adjusted Y-coordinate for proper spacing

    // Add Candidate Information
    const candidateInfo = [
      { label: "User ID", value: mockData.userId },
      {
        label: "Candidate Name",
        value: candidateName ? candidateName : mockData.name,
      },
      { label: "Mobile Number", value: ` +${mockData.mobile_number}` },
      { label: "Schedule Date", value: mockData.scheduledDate },
      {
        label: "Scheduled Time",
        value: convertTo12HourFormat(mockData.scheduledTime),
      },

      {
        label: "Job ID / Job Type",
        value: mockData.jobId,
      },
    ];

    const candidateRows = candidateInfo.map((info) => [info.label, info.value]);

    pdf.autoTable({
      head: [["Candidate Information", ""]],
      body: candidateRows,
      startY: 30, // Initial Y-coordinate for candidate information
      styles: { fontSize: 12, halign: "left" }, // Use a slightly smaller font for table content
    });

    // Add a gap before the main table
    let startY = pdf.lastAutoTable.finalY + 10; // Ensure sufficient spacing below the candidate information

    // Add the main table with question details
    const tableColumn = ["S.no", "Question", "Answer", "Mark in Percentage"];
    const tableRows = [];

    questionData.forEach((item, index) => {
      const rowData = [
        index + 1,
        item["question_text"], // Question
        item["answers"], // Answer
        `${item["similarity_percentage"]}%`, // Mark
      ];
      tableRows.push(rowData);
    });

    pdf.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: startY, // Ensure sufficient spacing below the candidate information
      styles: { fontSize: 11, halign: "center" }, // Use a slightly smaller font for table content
      didParseCell: (data) => {
        // Customize cell styling for the 'Answer' column
      },
    });

    // Add a gap before the total table
    let finalY = pdf.lastAutoTable.finalY + 10; // Ensure sufficient space after the main table

    // Add Total Table Header
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text("Summary Table", 14, finalY);

    // Total Table data
    const summaryColumn = ["Metric", "Count"];
    const summaryRows = [
      ["Wrong Answers (less than 30%)", wrongCount],
      ["Answers above 30%", aboveThirtyCount],
      ["Total Score", `${isNaN(finalScore) ? 0 : finalScore.toFixed(2)}%`],
    ];

    // Add the summary table
    pdf.autoTable({
      head: [summaryColumn],
      body: summaryRows,
      startY: finalY + 5, // Slight gap after the header
      styles: { fontSize: 11, halign: "center" },
    });

    // Save the PDF
    pdf.save(`Interview_Details_${mockData.userId}.pdf`);
  };

  // Calculate total score and counts based on the updated logic
  const calculateCounts = () => {
    let totalScore = 0;
    let wrongCount = 0;
    let aboveThirtyCount = 0; // New count for scores above 30

    questionData?.forEach((d) => {
      const percentage = parseFloat(d["similarity_percentage"]);

      // Apply the updated logic
      if (percentage < 30) {
        totalScore += 0; // Add 0 points for percentage below 30
        wrongCount++;
      } else {
        totalScore += percentage; // Use the exact percentage as points for others
        aboveThirtyCount++; // Increment count for percentages above 30
      }
    });

    return { totalScore, wrongCount, aboveThirtyCount };
  };

  // Get the counts and total score
  const { totalScore, wrongCount, aboveThirtyCount } = calculateCounts();

  // Calculate the final score as a percentage of total possible points (100 * number of questions)
  const finalScore = (totalScore / (questionData?.length * 100)) * 100;

  return (
    <>
      <Paper sx={{ border: 1 }}>
        <Dialog
          open={open}
          onClose={close}
          maxWidth="md"
          fullWidth
          BackdropProps={{
            style: { backgroundColor: "rgba(0, 0, 0, 0.5)" }, // Semi-transparent black
          }}
          PaperProps={{
            style: {
              backgroundColor: "#f5f5f5",
              boxShadow: "none",
              borderRadius: "8px",
              maxHeight: "90vh", // Set to 90% of the viewport height
              height: "auto",
              overflow: "auto",
            },
          }}
        >
          <DialogTitle>
            <Typography
              variant="h5"
              color="primary"
              align="center"
              fontWeight="bold"
              sx={{
                borderBottom: (theme) =>
                  `2px solid ${theme.palette.primary.main}`,
                paddingBottom: "8px", // Optional: Adds spacing below the text
              }}
            >
              Score Details
            </Typography>
          </DialogTitle>
          <DialogContent
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "stretch",
            }}
          >
            {!showTotalTable ? (
              <>
                <div className="status-header-wrapper">
                  <div style={{ fontSize: "1rem", padding: "40px 0px" }}>
                    Number of questions: {questionData?.length}
                  </div>
                  <div className="download-pdf" onClick={downloadPDF}>
                    <CloudDownloadIcon style={{ fontSize: "16px" }} /> Download
                    as PDF
                  </div>
                </div>
                <TableContainer>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          style={{
                            fontSize: "1rem",
                            backgroundColor: "#3f51b5", // Change to your desired color
                            color: "white", // White text for better contrast
                            textAlign: "center",
                          }}
                        >
                          S.No
                        </TableCell>
                        <TableCell
                          style={{
                            fontSize: "1rem",
                            backgroundColor: "#3f51b5",
                            color: "white",
                            textAlign: "center",
                          }}
                        >
                          Question
                        </TableCell>
                        <TableCell
                          style={{
                            fontSize: "1rem",
                            backgroundColor: "#3f51b5",
                            color: "white",
                            textAlign: "center",
                          }}
                        >
                          Mark in Percentage
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {questionData && questionData.length > 0 ? (
                        questionData.map((d, i) => (
                          <TableRow key={i}>
                            <TableCell
                              style={{ fontSize: "1rem", textAlign: "center" }}
                            >
                              {i + 1}
                            </TableCell>
                            <TableCell
                              style={{ fontSize: "1rem", textAlign: "left" }}
                            >
                              <div className="question-tab">
                                Q{i + 1} {d["question_text"]}
                              </div>
                              <div
                                className="question-tab"
                                style={{
                                  color: "green",
                                  textTransform: "capitalize",
                                }}
                              >
                                Ans : {d["answers"]}
                              </div>
                            </TableCell>
                            <TableCell
                              style={{ fontSize: "1rem", textAlign: "center" }}
                            >
                              {d["similarity_percentage"]}%
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell
                            colSpan={3}
                            style={{
                              fontSize: "1rem",
                              textAlign: "center",
                              // fontStyle: "italic",
                              color: "gray",
                            }}
                          >
                            Interview not attended
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            ) : (
              <>
                <TableContainer>
                  <p style={{ fontSize: "1rem" }}>
                    Number of questions: {questionData.length}
                  </p>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell style={{ fontSize: "1rem" }}>
                          Metric
                        </TableCell>
                        <TableCell style={{ fontSize: "1rem" }}>
                          Count
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell style={{ fontSize: "1rem" }}>
                          Wrong Answers (less than 30%)
                        </TableCell>
                        <TableCell style={{ fontSize: "1rem" }}>
                          {wrongCount}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell style={{ fontSize: "1rem" }}>
                          Answers above 30%
                        </TableCell>
                        <TableCell style={{ fontSize: "1rem" }}>
                          {aboveThirtyCount}
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell
                          style={{ fontSize: "1rem", fontWeight: "bold" }}
                        >
                          Total Score
                        </TableCell>
                        <TableCell
                          style={{ fontSize: "1rem", fontWeight: "bold" }}
                        >
                          {isNaN(finalScore) ? 0 : finalScore.toFixed(2)}%
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
          </DialogContent>
          <DialogActions>
            <div className="result-container-buttons">
              {!showTotalTable ? (
                <>
                  <Button
                    variant="contained"
                    onClick={() => setShowTotalTable(true)}
                    style={{
                      fontSize: "1rem",
                      width: "max-content",
                      margin: "0 8px",
                    }}
                  >
                    Total
                  </Button>
                  <Button
                    variant="outlined"
                    color="warning"
                    onClick={close}
                    style={{
                      fontSize: "1rem",
                      width: "max-content",
                      margin: "0 8px",
                    }}
                  >
                    Close
                  </Button>
                </>
              ) : (
                <Button
                  variant="contained"
                  className="m-4"
                  onClick={() => setShowTotalTable(false)}
                  style={{
                    marginBottom: "1rem",
                    width: "max-content",
                    fontSize: "1rem",
                    margin: "0 8px",
                  }}
                >
                  Back
                </Button>
              )}
            </div>
          </DialogActions>
        </Dialog>
      </Paper>
    </>
  );
};

export default InterviewScoreCard;
