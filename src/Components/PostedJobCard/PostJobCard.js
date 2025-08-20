import React, { useEffect, useState } from "react";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import Groups2Icon from "@mui/icons-material/Groups2";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import { formatRupees } from "../../Utils";
import axios from "axios";
import { HOSTED_API, INNO_API } from "../../Global";
import { toast } from "react-toastify";
import { Button } from "@mui/material";
import ShareIcon from "@mui/icons-material/Share";
import "./PostJobCard.css";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";

function PostJobCard({ jobData, handleJobDescription }) {
  const navigate = useNavigate();
  const [userData, setUserData] = useState();
  const [checkStatus, setCheckStatus] = useState(false);
  const [data, setData] = useState([]);
  const [appliedCandidates, setAppliedCandidates] = useState([]);
  const [selectedJob, setSelectedJobId] = useState("");

  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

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
        `${HOSTED_API}/${jobData.job_id}/reject_job`,
        payload,
        {
          headers: {
            Role: "internaluser",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Job rejected successfully.");
        handleRejectClose();
      } else {
        toast.error("Failed to reject the job.");
      }
    } catch (error) {
      console.error("Error rejecting job:", error);
      toast.error("An error occurred. Please try again later.");
    }
  };

  const jobId = localStorage.getItem("jobId");

  const fetchAppliedCandidateData = async () => {
    const payload = { jobId: jobData?.job_id };

    try {
      const response = await axios.post(`${INNO_API}`, payload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth-token")}`, // Add Bearer token to the Authorization header
        },
      });

      if (response.status === 200 || response.status === 201) {
        setAppliedCandidates(response.data);
        // setArray(response.data); // Assuming `response.data` is an array of objects
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchData = async () => {
    const payload = { jobId: jobId };

    try {
      const response = await axios.post(`${INNO_API}`, payload);

      if (response.status === 200 || response.status === 201) {
        setData(response.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchUserData = async () => {
    try {
      let payload = { user_id: jobData.user_id };
      let response = await axios.post(
        `${HOSTED_API}/get_user_details`,
        payload,
        {
          headers: {
            Role: "recruiter",
          },
        }
      );
      // console.log(response, "values");
      if (response.status === 200 || response.status === 201) {
        setUserData(response.data);
        // toast.success("User data fetched successfully");
      } else {
        toast.error("Somewhere facing issue... Please wait");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      toast.error("Failed to fetch user data. Please try again later.");
    }
  };

  const handleChangeStatus = async (value, jobId) => {
    setCheckStatus(true);
    const payload = {
      status_id: value,
      approved_status: 1,
    };

    try {
      const response = await axios.put(
        `${HOSTED_API}/${jobId}/update_status`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("x-access-token")}`, // Add Bearer token to the Authorization header
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        setCheckStatus(true);

        toast.success("Status changed");
      } else {
        toast.error("Failed to change status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error(
        error.response?.data?.message ||
          "An error occurred while updating the status"
      );
    }
  };

  const getStatus = async () => {
    try {
      let response = await axios.get(`${HOSTED_API}/${jobData.job_id}/status`, {
        headers: {
          Role: "admin",
        },
      });
      // console.log(response.data, "response"); // Log the actual data from the response
      if (response.status == 200 || response.status == 201) {
        if (response.data.approved_status == 0) {
          setCheckStatus(false);
        } else {
          setCheckStatus(true);
        }
      }
    } catch (error) {
      if (error.response) {
        // Server responded with a status code outside the range of 2xx
        console.error("Error Response:", error.response.data);
        console.error("Error Status:", error.response.status);
      } else if (error.request) {
        // Request was made but no response received
        console.error("Error Request:", error.request);
      } else {
        // Something else caused an error
        console.error("Error Message:", error.message);
      }
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);
  useEffect(() => {
    fetchAppliedCandidateData();
  }, []);

  useEffect(() => {
    getStatus();
  }, []);
  useEffect(() => {
    fetchData();
  }, []); // Empty dependency array to run only on mount

  return (
    <>
      <div className="job-card-wrapper">
        <div className="job-card">
          <div className="job-card-header">
            <div className="header-row">
              <div
                className="job-title"
                title={jobData.job_title || jobData.intern_title}
              >
                {jobData.job_id} - {jobData.job_title || jobData.intern_title}
              </div>
              <div className="action-buttons">
                {/* <button
                  className="view-button"
                  onClick={() =>
                    handleViewClicks(jobData.job_id, jobData.posting_type)
                  }
                >
                  <VisibilityIcon />
                </button> */}
                {/* <button
                  style={{
                    display: jobData.approved_status == 1 ? "block" : "none",
                  }}
                  className="share-button"
                  onClick={handleShareClick}
                >
                  <ShareIcon />
                </button> */}
              </div>
            </div>
            <div className="company-info">
              <a
                className="company-link"
                href={userData?.company_website}
                target="_blank"
                rel="noreferrer"
              >
                {userData?.company_name || "Company Name"}
              </a>
              <div className="location">
                <LocationOnIcon />
                {jobData?.location || userData?.location || "Location"}
              </div>
            </div>
          </div>
          <div className="job-card-body">
            <div className="job-description">
              <Button
                variant="contained"
                onClick={() =>
                  handleJobDescription(jobData.job_id, jobData.posting_type)
                }
              >
                View Job Description
              </Button>
            </div>
            <div className="posted-by">Posted by: {userData?.name} </div>
            <div className="job-details">
              <div className="job-type">
                {jobData.job_mode || jobData.intern_mode}
              </div>
              <div className="job-type">
                {jobData.job_type || jobData.intern_type}
              </div>
              <div className="job-type">{jobData.job_status}</div>
            </div>
          </div>
          <div className="job-card-footer">
            <div className="salary">
              <CurrencyRupeeIcon />
              {jobData?.salary !== undefined
                ? formatRupees(jobData.salary) // Format salary if it exists
                : jobData?.stipend !== undefined
                ? formatRupees(jobData.stipend) // Otherwise, format stipend if it exists
                : "Not Mentioned"}{" "}
              {/* Fallback message */}
            </div>
            <div className="applicants">
              <Groups2Icon />
              {appliedCandidates.length} Applicants
            </div>
          </div>

          <div
            style={{
              display: jobData.status_id !== "SOR" ? "flex" : "none",
            }}
            className="action-buttons-admin"
          >
            <Button
              onClick={() => handleChangeStatus("S2", jobData?.job_id)}
              disabled={checkStatus}
              variant="outlined"
            >
              {checkStatus ? "APPROVED" : "APPROVE"}
            </Button>
            <Button
              variant="outlined"
              onClick={() => handleRejectClick(jobData?.job_id)}
              sx={{
                color: "red",
                borderColor: "red",
                "&:hover": {
                  backgroundColor: "rgba(255, 0, 0, 0.1)", // Slight red background on hover
                },
              }}
            >
              REJECT
            </Button>
          </div>
        </div>
      </div>

      {/* Reject Dialog */}
      <Dialog open={isRejectDialogOpen} onClose={handleRejectClose}>
        <DialogTitle>Reject Job {selectedJob}</DialogTitle>
        <DialogContent>
          <TextField
            label="Rejection Reason"
            fullWidth
            multiline
            rows={4}
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Provide a reason for rejecting the job"
          />
        </DialogContent>
        <DialogActions>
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
    </>
  );
}

export default PostJobCard;
