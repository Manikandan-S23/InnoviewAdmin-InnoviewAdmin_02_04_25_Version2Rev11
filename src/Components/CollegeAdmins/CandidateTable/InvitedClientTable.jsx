import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Button, Paper, Stack } from "@mui/material";
import CandidateEmailDialog from "./CustomEmailDialog";

const InvitedClientsTable = () => {
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const paginationModel = { page: 0, pageSize: 5 };

  const columns = [
    { field: "postID", headerName: "Post ID", width: 150, editable: true },
    { field: "jobRole", headerName: "Job Role", width: 150, editable: true },
    {
      field: "experience",
      headerName: "Experience",
      width: 150,
      editable: true,
    },
    {
      field: "jobDescription",
      headerName: "Job Description",
      width: 150,
      renderCell: (params) => (
        <Button
          variant="text"
          size="small"
          onClick={() => window.open(params.value, "_blank")}
        >
          View
        </Button>
      ),
    },
    {
      field: "clientName",
      headerName: "Client Name",
      width: 150,
    },
    {
      field: "clientDetails",
      headerName: "Client Details",
      width: 150,
      renderCell: (params) => (
        <Button
          variant="text"
          size="small"
          onClick={() => alert(`Details: ${params.value}`)}
        >
          View
        </Button>
      ),
    },
    {
      field: "companyWebsite",
      headerName: "Company Website",
      renderCell: (params) => (
        <Button
          variant="text"
          size="small"
          onClick={() => window.open(params.row.companyWebsite, "_blank")}
        >
          View
        </Button>
      ),
      width: 150,
    },
    {
      field: "contactNumber",
      headerName: "Contact Number",
      width: 200,
    },
    {
      field: "emailSentOn",
      renderHeader: () => (
        <div
          style={{
            textAlign: "center",
            whiteSpace: "normal",
            fontWeight: "normal", // Ensure text is not bold
          }}
        >
          Email Sent <br />
          <span>(Date and Time)</span>
        </div>
      ),
      width: 200,
    },
    {
      field: "action",
      headerName: "Action",
      width: 200,
      renderCell: (params) => {
        return (
          <Button
            variant="outlined"
            onClick={() => {
              console.log(params.row);
              handleClickOpen();
            }}
          >
            Send Email
          </Button>
        );
      },
    },
  ];

  const rows = [];

  // const rows = [
  //   {
  //     postID: 1,
  //     jobRole: "Software Developer",
  //     experience: "3 years",
  //     jobDescription: "/jobs/software-developer",
  //     clientName: "John Doe",
  //     clientDetails: "Project details for John Doe",
  //     companyWebsite: "https://example.com",
  //     contactNumber: "+123456789",
  //     emailSentOn: "2025-01-25 10:30 AM",
  //   },
  //   {
  //     postID: 2,
  //     jobRole: "Product Manager",
  //     experience: "5 years",
  //     jobDescription: "/jobs/product-manager",
  //     clientName: "Jane Smith",
  //     clientDetails: "Project details for Jane Smith",
  //     companyWebsite: "https://example.com",
  //     contactNumber: "+987654321",
  //     emailSentOn: "2025-01-26 02:45 PM",
  //   },
  //   {
  //     postID: 3,
  //     jobRole: "Data Scientist",
  //     experience: "4 years",
  //     jobDescription: "/jobs/data-scientist",
  //     clientName: "Michael Johnson",
  //     clientDetails: "Project details for Michael Johnson",
  //     companyWebsite: "https://example.com",
  //     contactNumber: "+1122334455",
  //     emailSentOn: "2025-01-27 11:15 AM",
  //   },
  //   {
  //     postID: 4,
  //     jobRole: "UI/UX Designer",
  //     experience: "2 years",
  //     jobDescription: "/jobs/ui-ux-designer",
  //     clientName: "Emily Davis",
  //     clientDetails: "Project details for Emily Davis",
  //     companyWebsite: "https://example.com",
  //     contactNumber: "+9988776655",
  //     emailSentOn: "2025-01-28 04:20 PM",
  //   },
  //   {
  //     postID: 5,
  //     jobRole: "DevOps Engineer",
  //     experience: "6 years",
  //     jobDescription: "/jobs/devops-engineer",
  //     clientName: "Chris Lee",
  //     clientDetails: "Project details for Chris Lee",
  //     companyWebsite: "https://example.com",
  //     contactNumber: "+5566778899",
  //     emailSentOn: "2025-01-29 09:10 AM",
  //   },
  // ];

  return (
    <>
      <Paper
        sx={{
          height: 400,
          width: "100%",
          marginTop: 6,
          marginRight: 2,
          overflow: "auto",
          maxWidth: "100%",
        }}
      >
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[5, 10, 15]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            "& .MuiDataGrid-columnHeader": {
              whiteSpace: "normal",
              lineHeight: "1.2",
              fontWeight: "bold", // Optional for styling
              textAlign: "center", // Optional for alignment
            },
            border: 0,
            maxWidth: 1150,
          }}
          getRowId={(row) => row.postID}
          onRowSelectionModelChange={(newRowSelectionModel) => {
            const selectedRows = newRowSelectionModel.map((id) =>
              rows.find((candidate) => candidate.postID === id)
            );
            setSelectedCandidates(selectedRows);
          }}
        />
      </Paper>

      <Stack
        spacing={2}
        direction="row"
        sx={{ justifyContent: "center", alignItems: "center", marginTop: 4 }}
      >
        <Button
          variant="outlined"
          disabled={!selectedCandidates || selectedCandidates.length === 0}
          onClick={() => console.log(selectedCandidates)}
        >
          Send Email
        </Button>
        <Button
          variant="outlined"
          color="warning"
          onClick={() => setSelectedCandidates([])}
          disabled={!selectedCandidates || selectedCandidates.length === 0}
        >
          Cancel
        </Button>
      </Stack>

      <CandidateEmailDialog open={open} handleClose={handleClose} />
    </>
  );
};

export default InvitedClientsTable;
