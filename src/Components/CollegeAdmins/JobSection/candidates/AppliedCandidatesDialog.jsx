import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useState } from "react";
import { Typography, Stack } from "@mui/material";
import AllCandidates from "./AllCandidates";
import PassedCandidates from "./PassedCandidates";

export default function AppliedCandidatesDialog({
  handleClose,
  open,

  selectedCandidates,
}) {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Dialog fullWidth={true} maxWidth="xl" open={open} onClose={handleClose}>
        <DialogTitle>
          <Typography variant="h6" align="center">
            {`Candidates Applied to the Job: ${selectedCandidates?.job_id}`}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ width: "100%", bgcolor: "background.paper", mb: 4 }}>
            <Tabs value={value} onChange={handleChange} centered>
              <Tab label="all appplicants" />
              <Tab label="passed applicants" />
            </Tabs>
          </Box>

          {/* <Stack
            direction="row"
            justifyContent="flex-end"
            spacing={2}
            sx={{ marginTop: 4, marginBottom: 4 }}
          >
            <Button variant="contained" size="small">
              Send Email to Candidates
            </Button>
          </Stack> */}

          <DialogContentText>
            {value === 0 && (
              <AllCandidates selectedCandidates={selectedCandidates} />
            )}

            {value === 1 && (
              <PassedCandidates selectedCandidates={selectedCandidates} />
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
