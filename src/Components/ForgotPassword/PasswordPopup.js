import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

function ChangePasswordPopup({ open, onClose, onSubmit }) {
  const [email, setEmail] = useState("");
  const [new_password, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = () => {
    if (email && new_password) {
      onSubmit({ email, new_password });
    } else {
      alert("Please fill in both fields.");
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        width: "600px", // Set the width of the dialog
        position: "absolute",
        zIndex: 999,
        top: "15%",
        left: "30%",
        height: "350px", // Set the height of the dialog
      }}
    >
      <DialogTitle>Change Password</DialogTitle>
      <DialogContent sx={{ padding: "20px" }}>
        {/* Email Input */}
        <TextField
          label="Email"
          type="email"
          name="email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          margin="normal"
          sx={{ marginBottom: "16px" }} // Add margin to separate the fields
        />
        {/* New Password Input */}
        <TextField
          label="New Password"
          type={showPassword ? "text" : "password"}
          name="new_password"
          fullWidth
          value={new_password}
          onChange={(e) => setNewPassword(e.target.value)}
          margin="normal"
          sx={{ marginBottom: "16px" }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={togglePasswordVisibility}
                  edge="end"
                  aria-label="toggle password visibility"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </DialogContent>
      <DialogActions>
        {/* Close Button */}
        <Button onClick={onClose} color="warning" sx={{ minWidth: "80px" }}>
          Cancel
        </Button>
        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          color="primary"
          sx={{ minWidth: "80px" }}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ChangePasswordPopup;
