import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TableCell,
} from "@mui/material";
import { HOSTED_API } from "../../../Global";
import axios from "axios";

const fetchAllResumes = async (HOSTED_API) => {
  try {
    const response = await axios.get(`${HOSTED_API}/get_all_resumes`, {
      headers: {
        Role: "internaluser",
      },
    });

    return response.data.response;
  } catch (error) {
    console.log(error);
  }
};

const ResumeViewer = ({ resumeUrl, candidate }) => {
  const [open, setOpen] = useState(false);
  const [viewFile, setViewFile] = useState(null);

  const handleOpenModal = () => {
    setViewFile(resumeUrl); // Set resume URL
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setViewFile(null);
  };

  console.log("resumeUrl", resumeUrl);
  console.log("candidate", candidate);

  // useEffect(() => {
  //   const getResume = async () => {
  //     try {
  //       const allResumes = await fetchAllResumes(HOSTED_API);

  //       const resumeId = allResumes?.find(
  //         (resume) => resume.contact_number === candidate.mobile_number.slice(2)
  //       );

  //       console.log("resumeId", resumeId);
  //     } catch (error) {}
  //   };

  //   getResume();
  // }, [candidate]);

  return (
    <TableCell align="center">
      {/* Button to Open Resume */}
      <Button
        onClick={handleOpenModal}
        variant="text"
        color="primary"
        size="small"
        // disabled={!candidate.resume}
        disabled={true}
      >
        View Resume
      </Button>

      {/* Resume View Modal */}
      <Dialog open={open} onClose={handleCloseModal} maxWidth="lg" fullWidth>
        <DialogTitle>View Resume</DialogTitle>
        <DialogContent>
          {viewFile ? (
            <iframe
              src={viewFile} // Directly use the URL
              width="100%"
              height="500px"
              title="Resume Viewer"
              style={{ border: "none" }}
            />
          ) : (
            <p>Loading resume...</p>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </TableCell>
  );
};

export default ResumeViewer;
