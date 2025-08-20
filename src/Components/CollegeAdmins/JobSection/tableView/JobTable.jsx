import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Box,
  Button,
  Paper,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  Table,
  TableBody,
  TablePagination,
} from "@mui/material";
import CandidateEmailDialog from "../../CandidateTable/CustomEmailDialog";
import { toast } from "react-toastify";
import { HOSTED_API, INNO_API } from "../../../../Global";
import axios from "axios";
import AppliedCandidatesDialog from "../candidates/AppliedCandidatesDialog";
import { handleChangeStatus } from "../../../../Utils";

import SourceDetailsPopup from "./SourceDetailsPopup";
import ClientDetailsPopup from "./ClientDetailsPopup";
import Loader from "../../../loader/CircularIndeterminate";

const JobTable = ({ jobs, handleJobDescription }) => {
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState([]);
  const [selectedCandidates, setSelectedCandidates] = useState(null);
  const [openSourceDetail, setOpenSourceDetail] = useState(false);
  const [sourceDetails, setSourceDetails] = useState(null);
  const [openClientDetails, setOpenClientDetails] = useState(false);
  const [clientDetails, setClientDetails] = useState(null);
  const [openAppliedCandidates, setOpenAppliedCandidates] = useState(false);
  const [loading, setLoading] = useState(false);

  // State for reject
  const [selectedJob, setSelectedJobId] = useState("");
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [candidateDialogOpen, setCandidateDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleClickOpenAppliedCandidates = () => {
    setOpenAppliedCandidates(true);
  };

  const handleClickCloseAppliedCandidates = () => {
    setOpenAppliedCandidates(false);
  };

  // reject handlers
  const handleRejectClick = (JobID) => {
    setIsRejectDialogOpen(true);
    setSelectedJobId(JobID);
  };

  const handleRejectClose = () => {
    setIsRejectDialogOpen(false);
    setRejectionReason(""); // Reset the reason
  };

  const handleRejectSubmit = async () => {
    if (!rejectionReason.trim()) {
      toast.error("Please provide a reason for rejection.");
      return;
    }

    const payload = {
      status_id: "SOR",
      inactive_reason: rejectionReason,
    };

    try {
      const response = await axios.put(
        `${HOSTED_API}/${selectedJob}/reject_job`,
        payload,
        {
          headers: {
            Role: "internaluser",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Job rejected successfully.");
        setRows((prevRows) =>
          prevRows.map((row) =>
            row.job_id === selectedJob
              ? { ...row, approved_status: false, rejected: true }
              : row
          )
        );
        handleRejectClose();
      } else {
        toast.error("Failed to reject the job.");
      }
    } catch (error) {
      console.error("Error rejecting job:", error);
      toast.error("An error occurred. Please try again later.");
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const fetchAppliedCandidateData = async (job_id) => {
    const payload = { jobId: job_id };

    try {
      const response = await axios.post(`${INNO_API}`, payload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth-token")}`, // Add Bearer token to the Authorization header
        },
      });

      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchUserData = async (user_id) => {
    try {
      let payload = { user_id };
      let response = await axios.post(
        `${HOSTED_API}/get_user_details`,
        payload,
        {
          headers: {
            Role: "recruiter",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        return response.data;
        // toast.success("User data fetched successfully");
      } else {
        toast.error("Somewhere facing issue... Please wait");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      toast.error("Failed to fetch user data. Please try again later.");
    }
  };

  // Handle pagination changes
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to the first page
  };

  // Paginated data
  const paginatedJobs = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const fetchRows = async () => {
    setLoading(true); // Start loading
    try {
      const rows = await Promise.all(
        jobs.map(async (job) => {
          const experience = `${job.exp_min} - ${job.exp_max} Yrs`;
          const applicants =
            (await fetchAppliedCandidateData(job.job_id)) || [];
          const applicantsCount = applicants.length || 0;

          const user = (await fetchUserData(job.user_id)) || 0;

          return {
            ...job,
            experience,
            applicantsCount,
            applicants,
            postedBy: user.name || "NA",
          };
        })
      );
      setRows(rows);
    } catch (error) {
      console.error("Error fetching rows:", error);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  useEffect(() => {
    fetchRows();
  }, []);

  return (
    <>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
          }}
        >
          <Loader /> {/* Show Loader when loading */}
        </Box>
      ) : (
        <>
          <TableContainer
            component={Paper}
            sx={{
              width: "79vw",
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#1976d2" }}>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Posted ID
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Job Role
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Experience
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Company Website
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Location
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    No.of. Applicants
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Posted By
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Client Details
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Source Details
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontWeight: "bold",
                      color: "white",
                    }}
                  >
                    Active til
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Emailed Candidates
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Emailed Clients
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Post Status
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    Job Description
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedJobs?.map((row) => (
                  <TableRow key={row.job_id}>
                    <TableCell>{row.job_id}</TableCell>
                    <TableCell sx={{ textWrap: "nowrap" }}>
                      {row.job_title}
                    </TableCell>
                    <TableCell>{row.experience}</TableCell>
                    <TableCell>
                      <Button
                        variant="text"
                        onClick={() => window.open(row.companyWebsite)}
                      >
                        View
                      </Button>
                    </TableCell>
                    <TableCell>{row.location}</TableCell>
                    <TableCell>
                      <Button
                        variant="text"
                        onClick={() => {
                          setSelectedCandidates(row);
                          handleClickOpenAppliedCandidates();
                        }}
                        disabled={!row.applicantsCount}
                      >
                        {row.applicantsCount}
                      </Button>
                    </TableCell>
                    <TableCell sx={{ textWrap: "nowrap" }}>
                      {row.postedBy}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => {
                          setClientDetails({
                            name: "Test",
                            email: "test@email.com",
                            phoneNumber: "+91 1234567890",
                            companyName: "Test Company",
                            website: "https://www.test.com",
                          });
                          setOpenClientDetails(true);
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => {
                          setSourceDetails(row);
                          setOpenSourceDetail(true);
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                    <TableCell sx={{ textWrap: "nowrap" }}>
                      {row.deadline}
                    </TableCell>
                    <TableCell>{row.emailedCandidates || 0}</TableCell>
                    <TableCell>{row.emailedClients || 0}</TableCell>
                    <TableCell>
                      <Stack direction={"row"}>
                        <Button
                          variant="outlined"
                          sx={{ marginRight: 1 }}
                          disabled={row.approved_status}
                        >
                          {!row.approved_status ? "Approve" : "Approved"}
                        </Button>
                        <Button
                          variant="outlined"
                          color="warning"
                          onClick={() => handleRejectClick(row.job_id)}
                          disabled={row.rejected}
                        >
                          {!row.rejected ? "Reject" : "Rejected"}
                        </Button>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      {" "}
                      <Button
                        variant="text"
                        size="small"
                        onClick={() =>
                          handleJobDescription(row.job_id, row.posting_type)
                        }
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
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
        </>
      )}
      {/* </Paper> */}

      <CandidateEmailDialog open={open} handleClose={handleClose} />

      {/* Reject Dialog */}
      <Dialog
        open={isRejectDialogOpen}
        onClose={handleRejectClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
          Reject Job {selectedJob}
        </DialogTitle>
        <DialogContent sx={{ padding: "16px 24px" }}>
          <TextField
            label="Rejection Reason"
            fullWidth
            multiline
            rows={4}
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Provide a reason for rejecting the job"
            sx={{ marginTop: 2 }}
          />
        </DialogContent>
        <DialogActions
          sx={{ justifyContent: "space-between", padding: "16px 24px" }}
        >
          <Button onClick={handleRejectClose} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleRejectSubmit}
            variant="contained"
            color="error"
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <AppliedCandidatesDialog
        open={openAppliedCandidates}
        handleClose={handleClickCloseAppliedCandidates}
        selectedCandidates={selectedCandidates}
      />

      {openSourceDetail && (
        <SourceDetailsPopup
          source={sourceDetails}
          onClose={() => setOpenSourceDetail(false)}
        />
      )}

      {openClientDetails && (
        <ClientDetailsPopup
          client={clientDetails}
          onClose={() => setOpenClientDetails(false)}
        />
      )}
    </>
  );
};

export default JobTable;
