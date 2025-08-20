import * as React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import { Box, Typography } from "@mui/material";

export default function CircularIndeterminate() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1, // Adds spacing between loader and text
        maxHeight: "100vh", // Center it vertically in the page
      }}
    >
      <CircularProgress aria-label="Loading Indicator" size={30} />
      <Typography variant="body1">Loading...</Typography>
    </Box>
  );
}
