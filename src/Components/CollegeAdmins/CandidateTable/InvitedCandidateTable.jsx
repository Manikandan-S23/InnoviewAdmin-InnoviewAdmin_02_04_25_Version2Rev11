import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, Paper, Stack } from "@mui/material";
import CandidateEmailDialog from "./CustomEmailDialog";

const InvitedCandidateTable = () => {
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
    { field: "name", headerName: "Name", width: 150, editable: true },
    { field: "email", headerName: "Email", width: 150, editable: true },
    { field: "phone", headerName: "Phone", width: 150, editable: true },
    {
      field: "resumeLink",
      headerName: "Resume",
      width: 110,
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
    { field: "isInviteEmailSent", headerName: "Is Email Sent", width: 110 },
    { field: "isSignedup", headerName: "Is Signed Up", width: 110 },
    {
      field: "interviewAttended",
      headerName: "Interview Attended",
      width: 150,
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
            // disabled={!selectedCandidates || selectedCandidates.length === 0}
          >
            Send Email
          </Button>
        );
      },
    },
  ];

  // const rows = [
  //   {
  //     id: 1,
  //     name: "John Doe",
  //     email: "john.doe@example.com",
  //     phone: "+123456789",
  //     resumeLink: "/uploads/resume_1.pdf",
  //     isInviteEmailSent: "Yes",
  //     isSignedup: "No",
  //     interviewAttended: 0,
  //   },
  //   {
  //     id: 2,
  //     name: "Jane Smith",
  //     email: "jane.smith@example.com",
  //     phone: "+987654321",
  //     resumeLink: "/uploads/resume_2.pdf",
  //     isInviteEmailSent: "Yes",
  //     isSignedup: "No",
  //     interviewAttended: 0,
  //   },
  //   {
  //     id: 3,
  //     name: "Michael Johnson",
  //     email: "michael.johnson@example.com",
  //     phone: "+1122334455",
  //     resumeLink: "/uploads/resume_3.pdf",
  //     isInviteEmailSent: "Yes",
  //     isSignedup: "Yes",
  //     interviewAttended: 2,
  //   },
  //   {
  //     id: 4,
  //     name: "Emily Davis",
  //     email: "emily.davis@example.com",
  //     phone: "+9988776655",
  //     resumeLink: "/uploads/resume_4.pdf",
  //     isInviteEmailSent: "Yes",
  //     isSignedup: "No",
  //     interviewAttended: 0,
  //   },
  //   {
  //     id: 5,
  //     name: "Chris Lee",
  //     email: "chris.lee@example.com",
  //     phone: "+5566778899",
  //     resumeLink: "/uploads/resume_5.pdf",
  //     isInviteEmailSent: "Yes",
  //     isSignedup: "Yes",
  //     interviewAttended: 2,
  //   },
  // ];

  const rows = [];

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
          sx={{ border: 0, maxWidth: 1150 }}
          getRowId={(row) => row.id}
          onRowSelectionModelChange={(newRowSelectionModel) => {
            // Map selected row IDs to the actual data
            const selectedRows = newRowSelectionModel.map((id) =>
              rows.find((candidate) => candidate.id === id)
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
          onClick={() => setSelectedCandidates([])} // Reset selected candidates
          disabled={!selectedCandidates || selectedCandidates.length === 0}
        >
          Cancel
        </Button>
      </Stack>

      <CandidateEmailDialog open={open} handleClose={handleClose} />
    </>
  );
};

export default InvitedCandidateTable;
