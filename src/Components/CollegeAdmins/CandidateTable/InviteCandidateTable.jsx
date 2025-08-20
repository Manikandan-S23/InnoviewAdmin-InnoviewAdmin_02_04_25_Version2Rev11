import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import {
  Button,
  Stack,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useState } from "react";

// import { data } from "./TestData";
import MultipleFilesUpload from "./MultipleFilesUpload";
import AddIcon from "@mui/icons-material/Add";
import { HOSTED_API } from "../../../Global";
import axios from "axios";
import { Visibility } from "@mui/icons-material";

export const fetchAllResumeData = async (
  HOSTED_API,
  setResumeData,
  setRows
) => {
  try {
    const response = await axios.get(`${HOSTED_API}/get_all_resumes`, {
      headers: {
        Role: "internaluser",
      },
    });

    setResumeData(response.data.response);
    setRows(alterRow(response.data.response));
  } catch (error) {
    console.log(error);
  }
};

const alterRow = (resumeData) =>
  resumeData?.map((candidate, index) => ({
    ...candidate,
    id: candidate?.resume_id,
    serial: index + 1,
  }));

export default function InviteCandidateTable() {
  const [selectedCandidates, setSelectedCandidates] = useState(null);
  const [isResumeClicked, setIsResumeCliked] = useState(false);
  const [resumeData, setResumeData] = useState([]);
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [resume, setResume] = useState(null);

  const hanleSendEmail = () => {
    console.log("Selected Candidates:", selectedCandidates);
  };

  const fetchAllResumeData = async () => {
    try {
      const response = await axios.get(`${HOSTED_API}/get_all_resumes`, {
        headers: {
          Role: "internaluser",
        },
      });

      setResumeData(response.data.response);
      setRows(alterRow(response.data.response));

      // console.log(response.data.response);
    } catch (error) {
      console.log(error);
    }
  };

  const columns = [
    { field: "serial", headerName: "S.No", width: 50 },

    {
      field: "resume_id",
      headerName: "Resume ID",
      width: 150,
      editable: true,
    },
    {
      field: "name",
      headerName: "Name",
      width: 150,
      editable: true,
    },

    {
      field: "email_id",
      headerName: "Email",
      width: 150,
      editable: true,
    },
    {
      field: "contact_number",
      headerName: "Phone",
      type: "number",
      width: 110,
      editable: true,
    },
    {
      field: "resumeLink",
      headerName: "Resume",
      width: 110,
      renderCell: (params) => (
        <Button
          variant="text"
          size="small"
          startIcon={<Visibility />}
          onClick={async () => {
            setOpen(true);

            try {
              const response = await axios.get(
                `${HOSTED_API}/${params.row.resume_id}/get_resume_file`,
                {
                  responseType: "blob",
                  headers: {
                    Role: "internaluser",
                  },
                }
              );

              const pdfBlob = new Blob([response.data], {
                type: "application/pdf",
              });
              const pdfUrl = URL.createObjectURL(pdfBlob);
              setResume(pdfUrl);
            } catch (error) {
              console.error("Error fetching the resume:", error);
            }
          }}
        >
          View
        </Button>
      ),
    },
  ];

  React.useEffect(() => {
    const fetchData = async () =>
      fetchAllResumeData(HOSTED_API, setResumeData, setRows);

    fetchData();
  }, []);

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
        <Stack spacing={2} direction={"row"}>
          <Button
            variant="outlined"
            color="primary"
            aria-label="upload resume"
            onClick={() => setIsResumeCliked(true)}
            startIcon={<AddIcon />}
          >
            Upload Resumes
          </Button>

          {isResumeClicked && (
            <Button
              variant="outlined"
              color="warning"
              aria-label="upload resume"
              onClick={() => setIsResumeCliked(false)}
            >
              Cancel
            </Button>
          )}
        </Stack>
      </Box>

      {!isResumeClicked && (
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
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 5,
                  },
                },
              }}
              onRowSelectionModelChange={(newRowSelectionModel) => {
                const selectedRows = newRowSelectionModel.map((id) =>
                  rows.find((candidate) => candidate.id === id)
                );

                setSelectedCandidates(selectedRows);
              }}
              pageSizeOptions={[5, 10, 15]}
              checkboxSelection
              disableRowSelectionOnClick
              autosizeOnMount
              sx={{
                border: 0,
                maxWidth: 1150, // Ensure horizontal scrolling is activated when needed
              }}
            />
          </Paper>

          {selectedCandidates && (
            <Stack
              variant="body2"
              spacing={2}
              direction="row"
              sx={{
                justifyContent: "center",
                alignItems: "center",
                marginTop: 4,
              }}
            >
              <Button variant="contained" onClick={hanleSendEmail}>
                Send
              </Button>
              <Button variant="outlined" color="warning">
                Cancel
              </Button>
            </Stack>
          )}
        </>
      )}

      {isResumeClicked && (
        <MultipleFilesUpload
          setIsResumeClicked={setIsResumeCliked}
          fetchAllResumeData={fetchAllResumeData}
        />
      )}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>View Resume</DialogTitle>
        <DialogContent>
          {resume && (
            <iframe
              src={resume}
              width="100%"
              height="500px"
              title="Resume Viewer"
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
