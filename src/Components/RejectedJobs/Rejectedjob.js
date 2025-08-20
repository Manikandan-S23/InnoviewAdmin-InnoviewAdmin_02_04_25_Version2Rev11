import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Rejectedjob.css";
import noData from "../../assets/LoginScreens/notfound.svg";
import { HOSTED_API } from "../../Global";
import PostJobCardSkeleton from "../SkeletonLoader/ForJobCard/PostJobCardSkeleton";
import PostJobCard from "../PostedJobCard/PostJobCard";

function Rejectedjob() {
  const [rejectedJobs, setRejectedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userId = localStorage.getItem("user_id");

  const fetchRejectedJobs = async () => {
    try {
      const jobResponse = await axios.get(`${HOSTED_API}/all_jobs`, {
        headers: {
          Role: "admin",
          "Content-Type": "application/json",
        },
      });

      const internResponse = await axios.get(`${HOSTED_API}/all_internships`, {
        headers: {
          Role: "admin",
        },
      });
      if (jobResponse.status === 200 && internResponse.status === 200) {
        setRejectedJobs([
          ...jobResponse.data.reverse(),
          ...internResponse.data,
        ]);
        toast.success("Jobs and Internships Fetched Successfully");
      }
    } catch (err) {
      setError(err.message);
      toast.error("Failed to fetch data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchRejectedJobs();
    }, 3000); // 3 seconds delay

    return () => clearTimeout(timeout);
  }, []);

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="rejected-jobs-container">
      <div className="posted-job-wrapper">
        <div className="posted-job-container">
          {loading ? (
            Array(6) // Adjust the number for how many skeletons you want to show
              .fill(0)
              .map((_, index) => <PostJobCardSkeleton key={index} />)
          ) : rejectedJobs.length > 0 ? (
            rejectedJobs
              .filter((job) => job.status_id === "SOR") // Filter rejected jobs
              .map((job) => <PostJobCard key={job.id} jobData={job} />) // Render filtered jobs
          ) : (
            <div className="no-data-found">
              <img className="no-data-found-imag" src={noData} alt="No Data" />
              <p>No jobs found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Rejectedjob;
