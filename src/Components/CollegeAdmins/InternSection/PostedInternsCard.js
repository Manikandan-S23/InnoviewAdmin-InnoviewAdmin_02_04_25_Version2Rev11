import React, { useEffect, useState } from "react";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import Groups2Icon from "@mui/icons-material/Groups2";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { HOSTED_API, INNO_API } from "../../../Global";
import { toast } from "react-toastify";
import { formatRupees } from "../../../Utils";
import { Button } from "@mui/material";

function InternshipCard({ internship }) {
  console.log(internship, "internship");
  const navigate = useNavigate();
  const [checkStatus, setCheckStatus] = useState(false);
  const [appliedCandidates, setAppliedCandidates] = useState([]);

  //
  const handleViewClicks = (internId) => {
    navigate("/intern-details");
    localStorage.setItem("ViewInternId", internId);
  };

  const jobId = localStorage.getItem("ViewInternId");

  const fetchAppliedCandidateData = async () => {
    const payload = { jobId: internship?.job_id };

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

  const getStatus = async () => {
    try {
      let response = await axios.get(
        `${HOSTED_API}/${internship.job_id}/status`,
        {
          headers: {
            Role: "admin",
          },
        }
      );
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
  const handleChangeStatus = async (value, jobId) => {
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

  useEffect(() => {
    getStatus();
  }, []);

  useEffect(() => {
    fetchAppliedCandidateData();
  }, []);

  return (
    <>
      <div className="post-card-wrapper">
        <div className="post-card-container">
          <div className="header-section">
            <div className="header-row-1">
              <div className="post-jobcard-title">
                {internship.job_id} - {internship.intern_title || "Role"}
              </div>
              <div
                className="view-button"
                onClick={() => handleViewClicks(internship?.job_id)}
              >
                <VisibilityIcon />
                View
              </div>
            </div>
            <div
              style={{
                textTransform: "capitalize",
              }}
              className="post-company-name"
            >
              <a
                style={{
                  textDecoration: "none",
                }}
                href={internship?.userData?.company_website}
                target="blank"
              >
                {internship?.userData?.company_name || "Company Name"}
              </a>
            </div>
            <div
              style={{
                textTransform: "capitalize",
              }}
              className="post-job-location"
            >
              <LocationOnIcon /> {internship?.userData?.location || "Location"}
            </div>
          </div>

          <div className="body-section">
            <div
              onClick={() => handleViewClicks(internship.job_id)}
              className="post-job-description"
            >
              View Intern Description
            </div>
            {/* <div className="post-job-salary">{job.salary}</div> */}
            <div className="post-job-deadline">
              {/* {job.deadline || "Tomorrow"} */}
            </div>
            <div className="footer-job-card-wrapper">
              <div className="job-type">
                {internship.intern_mode || "In Office"}
              </div>
              <div className="job-type">
                {internship.intern_type || "Full-Time"}
              </div>
              <div className="job-status job-type">
                {internship.status || "Active"}
              </div>
            </div>
            {/* <div className="job-post-button-section">
              <div className="edit-jobpost-button">View</div>
              <div className="edit-jobpost-button">Edit</div>
              <div className="delete-jobpost-button">Delete</div>
            </div> */}{" "}
            <div className="posted-by">
              Posted by : {internship?.userData?.name}
            </div>
          </div>
          <div className="footer-job-wrapper">
            <div className="footer-job-card">
              <div className="salary">
                <CurrencyRupeeIcon />{" "}
                {formatRupees(internship?.stipend) || 25000}
              </div>
              <div className="applicants-applied">
                <Groups2Icon />
                {appliedCandidates.length}
              </div>
            </div>

            <div className="action-buttons-admin">
              <Button
                onClick={() => handleChangeStatus("S2", internship?.job_id)}
                disabled={checkStatus}
                variant="outlined"
              >
                {checkStatus ? "APPROVED" : "APPROVE"}
              </Button>
              <Button variant="outlined">REJECT</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default InternshipCard;
