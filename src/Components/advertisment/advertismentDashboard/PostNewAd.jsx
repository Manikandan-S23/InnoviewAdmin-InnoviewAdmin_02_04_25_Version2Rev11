import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Box,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const PostNewAd = ({ open, onClose }) => {
  const [targetUser, setTargetUser] = useState([]);
  const [scheduleDate, setScheduleDate] = useState(null);
  const [postedTill, setPostedTill] = useState(null);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  // Handle File Selection
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0]; // Only one file

    if (selectedFile) {
      const fileType = selectedFile.type.split("/")[0]; // Get type (image, video, audio)
      if (["image", "video", "audio"].includes(fileType)) {
        setFile(selectedFile);
      } else {
        alert("Invalid file type! Please upload an image, video, or audio.");
        setFile(null);
      }
    }
  };

  // Handle Checkbox Change
  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    setTargetUser((prev) =>
      checked ? [...prev, name] : prev.filter((user) => user !== name)
    );
  };

  // Handle Form Submission
  const handlePost = () => {
    if (!title || !targetUser.length || !scheduleDate || !postedTill || !file) {
      alert("All fields are mandatory!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("targetUser", targetUser.join(","));
    formData.append(
      "scheduleDate",
      scheduleDate ? scheduleDate.toISOString() : ""
    );
    formData.append("postedTill", postedTill ? postedTill.toISOString() : "");

    if (file) {
      formData.append("file", file); // Append single file
    }

    // Log FormData (Since we don't have an API yet)
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "primary.main",
          color: "#fff",
        }}
      >
        Post a new Ad / Notification
        <IconButton onClick={onClose} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Title"
            variant="outlined"
            fullWidth
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <FormControl component="fieldset" required>
            <FormLabel component="legend">Select Target Users</FormLabel>
            <FormGroup row>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={targetUser.includes("candidates")}
                    onChange={handleCheckboxChange}
                    name="candidates"
                  />
                }
                label="Candidates"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={targetUser.includes("recruiters")}
                    onChange={handleCheckboxChange}
                    name="recruiters"
                  />
                }
                label="Recruiters"
              />
            </FormGroup>
          </FormControl>

          {/* File Upload Section */}
          <input
            type="file"
            accept="image/*,video/*,audio/*"
            onChange={handleFileChange}
            style={{ display: "none" }}
            id="file-upload"
            required
          />
          <label htmlFor="file-upload">
            <Box
              sx={{
                border: "2px dashed gray",
                borderRadius: 2,
                padding: 3,
                textAlign: "center",
                cursor: "pointer",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <CloudUploadIcon fontSize="large" color="primary" />
              <Typography variant="body2" color="textSecondary">
                Upload image, video, or audio
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Click to browse and upload
              </Typography>
              {file && (
                <Typography variant="body2" color="primary">
                  Selected: {file.name}
                </Typography>
              )}
            </Box>
          </label>

          {/* Date Pickers */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              label="Schedule Post"
              inputFormat="MM/DD/YYYY"
              value={scheduleDate}
              onChange={(date) => setScheduleDate(date)}
              renderInput={(params) => (
                <TextField {...params} fullWidth required />
              )}
            />
            <DesktopDatePicker
              label="Posted Till"
              inputFormat="MM/DD/YYYY"
              value={postedTill}
              onChange={(date) => setPostedTill(date)}
              renderInput={(params) => (
                <TextField {...params} fullWidth required />
              )}
            />
          </LocalizationProvider>

          {/* Action Buttons */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={handlePost}>
              Post
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default PostNewAd;
