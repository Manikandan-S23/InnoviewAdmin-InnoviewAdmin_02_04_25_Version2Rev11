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
  Tab,
} from "@mui/material";
import "./UsersType.css";
import { HOSTED_API } from "../../../Global";
import axios from "axios";
import { toast } from "react-toastify";
import PopupCard from "./PopupCard/RecruiterPopup";
import Loader from "../../loader/CircularIndeterminate";

function RecruitersTable() {
  const [recruiters, setRecruiters] = useState([]);
  const [selectedRecruiter, setSelectedRecruiter] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${HOSTED_API}/get_all_users`, {
        headers: {
          Role: "internaluser",
        },
      });
      if (response.status === 200 || response.status === 201) {
        setRecruiters(response.data.users);
        toast.success("All users fetched");
      }
    } catch (error) {
      console.error("Error fetching users:", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllUsers();
  }, []);

  const handleViewDetails = (recruiter) => {
    setSelectedRecruiter(recruiter);
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    setSelectedRecruiter(null);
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
  const paginatedRecruiters = recruiters.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <div className="recruiter-table-wrapper">
      <div className="recruiter-header">
        <div className="recruiter-title">Registered Recruiters</div>
        <div className="recruiter-length">{recruiters.length}</div>
      </div>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: "100%" }} aria-label="recruiters table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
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
                Username
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Email
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Phone No
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Company
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Loader />
                </TableCell>
              </TableRow>
            ) : (
              paginatedRecruiters.map((recruiter, index) => (
                <TableRow
                  key={recruiter.id}
                  sx={{ "&:hover": { backgroundColor: "#f1f1f1" } }}
                >
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">
                    {recruiter.recruiter_id || "Not Entered"}
                  </TableCell>
                  <TableCell align="center">
                    <div className="name-table-cell">
                      {recruiter.name || "Not Entered"}
                    </div>
                  </TableCell>
                  <TableCell align="center">
                    {recruiter.email || "Not Entered"}
                  </TableCell>
                  <TableCell align="center">
                    {recruiter.mobile_no || "Not Entered"}
                  </TableCell>
                  <TableCell align="center">
                    {recruiter.company_name || "Not Entered"}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => handleViewDetails(recruiter)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[50, 250, 500]}
          component="div"
          count={recruiters.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Popup for Viewing Details */}
      {isPopupOpen && (
        <PopupCard recruiter={selectedRecruiter} onClose={handleClosePopup} />
      )}
    </div>
  );
}

export default RecruitersTable;
