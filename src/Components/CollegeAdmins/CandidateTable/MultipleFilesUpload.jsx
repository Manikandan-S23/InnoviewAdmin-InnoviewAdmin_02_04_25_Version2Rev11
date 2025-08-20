import React, { useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
  IconButton,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import {
  Visibility,
  Delete,
  DeleteForever,
  InsertDriveFile, // File icon
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { CloudUpload } from "@mui/icons-material";
import axios from "axios";
import { HOSTED_API } from "../../../Global";
import { toast } from "react-toastify";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const MultipleFilesUpload = ({ setIsResumeClicked, fetchAllResumeData }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [open, setOpen] = useState(false);
  const [viewFile, setViewFile] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]); // Track selected rows for checkbox
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files).filter(
      (file) => file.type === "application/pdf"
    ); // Only allow PDFs
    setSelectedFiles((prev) => [...prev, ...files]);
  };

  const handleViewFile = (file) => {
    setViewFile(file);
    setOpen(true); // Open modal to view the file
  };

  const handleCloseModal = () => {
    setOpen(false); // Close the modal
    setViewFile(null);
  };

  const handleRemoveSelected = () => {
    setSelectedFiles((prev) =>
      prev.filter((file) => !selectedRows.includes(file.name))
    );
    setSelectedRows([]); // Clear selection after removing
  };

  const handleRemoveAllFiles = () => {
    setSelectedFiles([]); // Remove all files
    setSelectedRows([]); // Clear selection
  };

  const handleUpload = async () => {
    const formData = new FormData();

    setUploading(true);

    // Ensure only one file is uploaded
    if (selectedFiles.length > 1) {
      alert("Please upload only one file at a time.");
      return;
    }

    console.log("selected rows:", selectedRows);

    // Append selected files to the formData object
    selectedRows.forEach((fileName) => {
      const file = selectedFiles.find((f) => f.name === fileName);
      if (file) {
        formData.append("file", file); // 'files' is the field name expected by the API
      }
    });

    try {
      const response = await axios.post(
        `${HOSTED_API}/resume_extractor`,
        formData,
        {
          headers: {
            Role: "internaluser",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success(response.data.response.message);

      await fetchAllResumeData();

      setSelectedFiles([]); // Clear selected files
      setIsResumeClicked(false);
    } catch (error) {
      console.error("Error uploading files:", error);
      toast.error("Failed to upload files. Please try again.");
    }

    setUploading(false);
  };

  const rows = selectedFiles.map((file, index) => ({
    id: index + 1,
    fileName: file.name,
    fileSize: `${(file.size / 1024).toFixed(2)} KB`,
    file,
  }));

  const columns = [
    {
      field: "serial",
      headerName: "#",
      width: 80,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => params.row.id,
    },
    {
      field: "fileName",
      headerName: "Filename",
      flex: 1,
      headerAlign: "center",
      align: "left",
    },
    {
      field: "fileSize",
      headerName: "File Size",
      width: 150,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <Stack spacing={1} direction="row" justifyContent="center">
          <Button
            variant="text"
            startIcon={<Visibility />}
            onClick={() => handleViewFile(params.row.file)}
          >
            View
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Typography sx={{ display: "block", marginBottom: 2 }}>
        Upload single resume file
      </Typography>

      {/* File upload area */}
      <Box
        sx={{
          height: 100,
          marginBottom: 2,
          borderRadius: 2,
          border: "2px dashed grey",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          backgroundColor: "rgba(184, 184, 184, 0.1)", // Light gray with opacity
        }}
      >
        <Stack>
          <Button component="label" variant="contained">
            Browse Files
            <VisuallyHiddenInput type="file" onChange={handleFileChange} />
            <InsertDriveFile sx={{ marginLeft: 1 }} />
          </Button>
        </Stack>
      </Box>

      {/* Display table */}
      {selectedFiles.length > 0 && (
        // <Box sx={{ marginTop: 2 }}>
        <Paper sx={{ height: 400, width: "100%" }}>
          {/* Remove All Button */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              padding: 1,
            }}
          >
            <Button
              onClick={handleRemoveAllFiles}
              variant="text"
              color="error"
              startIcon={<DeleteForever />}
            >
              Remove All
            </Button>
          </Box>

          <DataGrid
            rows={rows}
            columns={columns}
            checkboxSelection
            onRowSelectionModelChange={(newSelection) => {
              const selectedFilesNames = newSelection.map(
                (id) => rows.find((row) => row.id === id)?.fileName
              );
              setSelectedRows(selectedFilesNames);
            }}
            pageSize={5}
            pageSizeOptions={[5, 10]}
            sx={{
              border: 0,
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: "bold",
              },
            }}
          />
        </Paper>
        // </Box>
      )}

      {/* Buttons for upload and remove selected */}
      {selectedFiles.length > 0 && (
        <Box sx={{ marginTop: 8 }}>
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              startIcon={<CloudUpload />}
              fullWidth
              disabled={selectedRows.length === 0}
              onClick={handleUpload}
              loading={uploading}
            >
              Upload
            </Button>
            <Button
              variant="contained"
              color="warning"
              startIcon={<Delete />}
              fullWidth
              disabled={selectedRows.length === 0}
              onClick={handleRemoveSelected}
            >
              Remove Selected
            </Button>
          </Stack>
        </Box>
      )}

      {/* Modal for viewing PDF */}

      <Dialog open={open} onClose={handleCloseModal} maxWidth="lg" fullWidth>
        <DialogTitle>View Resume</DialogTitle>
        <DialogContent>
          {viewFile && (
            <iframe
              src={URL.createObjectURL(viewFile)}
              width="100%"
              height="500px"
              title="Resume Viewer"
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MultipleFilesUpload;
