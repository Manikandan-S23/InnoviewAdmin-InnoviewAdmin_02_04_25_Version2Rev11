import React, { useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import SearchIcon from "@mui/icons-material/Search";
import FilterByDate from "./tableView/FilterByDate";
import PostJobCard from "../../PostedJobCard/PostJobCard";
import PostJobCardSkeleton from "../../SkeletonLoader/ForJobCard/PostJobCardSkeleton";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import TableRowsIcon from "@mui/icons-material/TableRows";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { Stack, Typography, Box } from "@mui/material";
import JobTable from "./tableView/JobTable";
import noData from "../../../assets/LoginScreens/notfound.svg";
import { useNavigate } from "react-router-dom";
import { HOSTED_API } from "../../../Global"; // Ensure this is correctly imported
import "./JobSection.css";
import { Button } from "@mui/material";
import ViewSelection from "./ViewSelection";

function JobSection() {
  const [jobData, setJobData] = useState([]); // All job data
  const [filteredJobs, setFilteredJobs] = useState([]); // Filtered jobs
  const [searchQuery, setSearchQuery] = useState(""); // Search input
  const [selectedDateRange, setSelectedDateRange] = useState(null); // Selected date range
  const [loading, setLoading] = useState(true); // Loading state
  const [view, setView] = useState("card"); // View state (card/table)
  const [error, setError] = useState(null); // Error state
  const navigate = useNavigate();

  // Fetch job data from the API
  const fetchJobData = async () => {
    try {
      const response = await axios.get(`${HOSTED_API}/all_jobs`, {
        headers: {
          Role: "admin",
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200 || response.status === 201) {
        const jobs = response.data
          .filter((job) => job.status_id !== "SOR")
          .reverse();
        setJobData(jobs);
        setFilteredJobs(jobs); // Initialize filtered jobs
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobData();
  }, []);

  // Apply search and date filters
  const applyFilters = () => {
    let filtered = jobData;

    // Apply search query filter
    if (searchQuery) {
      const normalizedQuery = searchQuery.toLowerCase(); // Normalize the search query
      filtered = filtered.filter((job) => {
        const normalizedTitle = job.job_title?.toLowerCase() || ""; // Use optional chaining and fallback to an empty string
        const normalizedId = job.job_id?.toLowerCase() || ""; // Normalize job_id
        const normalizedSkills = job.skills?.toLowerCase() || ""; // Normalize skills
        return (
          normalizedTitle.includes(normalizedQuery) || // Match in job_title
          normalizedId.includes(normalizedQuery) || // Match in job_id
          normalizedSkills.includes(normalizedQuery) // Match in skills
        );
      });
    }

    // Apply date range filter
    if (selectedDateRange && selectedDateRange.start && selectedDateRange.end) {
      const { start, end } = selectedDateRange;
      filtered = filtered.filter((job) => {
        const jobDate = dayjs(job.created_at); // Use created_at for date filtering
        return jobDate.isBetween(start, end, null, "[]");
      });
    }

    setFilteredJobs(filtered);
  };

  // Handle search input change
  const handleSearch = () => {
    applyFilters();
  };

  // Handle date range change
  const handleDateChange = (dateRange) => {
    setSelectedDateRange(dateRange); // Update the selected date range
    applyFilters(); // Reapply filters with the updated date range
  };

  // Handle job description navigation
  const handleJobDescription = (jobId, type) => {
    navigate(type === "internship" ? "/intern-details" : "/job-details");
    localStorage.setItem("ViewJobId", jobId);
  };

  // Handle view change (card/table)
  const handleChange = (event, nextView) => {
    setView(nextView);
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="posted-jobs-tab">
      {/* Search Section */}
      <div className="jobs-search">
        <input
          type="text"
          className="jobpost-search"
          placeholder="Search by job role..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button
          variant="contained"
          startIcon={<SearchIcon />}
          sx={{ backgroundColor: "#288eaf" }}
          className="job-post-search-button"
          onClick={handleSearch}
        >
          Search
        </Button>

        {/* Date Filter */}
        <FilterByDate onDateChange={handleDateChange} />
      </div>

      {/* View Toggle Section */}
      <Stack direction="row" justifyContent="flex-end">
        <ViewSelection view={view} setView={setView} />
      </Stack>

      <Stack direction="row" justifyContent="flex-start" mb={4}>
        <Typography>No.of posts: {filteredJobs?.length || 0} </Typography>
      </Stack>

      {/* Job Display Section */}
      {view === "card" && (
        <div className="posted-job-container">
          {loading ? (
            Array(6)
              .fill(0)
              .map((_, index) => <PostJobCardSkeleton key={index} />)
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <PostJobCard
                key={job.id}
                jobData={job}
                handleJobDescription={handleJobDescription}
              />
            ))
          ) : (
            <div className="no-data-found">
              <img className="no-data-found-imag" src={noData} alt="No Data" />
              <p>No jobs found.</p>
            </div>
          )}
        </div>
      )}

      {view === "table" && (
        <JobTable
          jobs={filteredJobs}
          handleJobDescription={handleJobDescription}
        />
      )}
    </div>
  );
}

export default JobSection;
