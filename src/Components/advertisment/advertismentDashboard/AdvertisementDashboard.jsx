import React, { useState } from "react";
import { Box, Typography, Grid2, Button, Stack } from "@mui/material";
import AdvertisementCard from "./AdvertisementCard";
import AddIcon from "@mui/icons-material/Add";
import Character from "../../../assets/Character.png";
import PostNewAd from "./PostNewAd";

const NoAdds = () => {
  const [open, setOpen] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "calc(80vh - 200px)",
        width: "100%",
        textAlign: "center",
      }}
    >
      <img
        src={Character}
        alt="No ads available"
        style={{ width: "194.99px", height: "236.94px" }}
      />
      <Typography variant="h6" sx={{ mt: 2, fontFamily: "body2" }}>
        No Ads Published Yet!
      </Typography>
      <Typography sx={{ mt: 1, fontFamily: "body2" }}>
        It looks like you haven't posted ads yet. <br /> Start reaching your
        audience by creating your first ad now!
      </Typography>
      <Button
        variant="contained"
        sx={{ mt: 2, p: 1 }}
        onClick={() => setOpen(true)}
      >
        <AddIcon /> Create New Ad
      </Button>
      <PostNewAd open={open} onClose={() => setOpen(false)} />
    </Box>
  );
};

const AdvertisementDashboard = () => {
  const [open, setOpen] = useState(false);

  const arr = [
    {
      id: 1,
      title: "Ad 1",
      targetUser: ["candidates"],
      scheduleDate: new Date("2023-10-01T10:00:00Z"),
      postedTill: new Date("2023-10-10T10:00:00Z"),
      file: "https://placehold.co/600x400.png", // Direct link to a placeholder image
    },
    {
      id: 2,
      title: "Ad 2",
      targetUser: ["recruiters"],
      scheduleDate: new Date("2023-10-05T10:00:00Z"),
      postedTill: new Date("2023-10-15T10:00:00Z"),
      file: "https://www.w3schools.com/html/mov_bbb.mp4", // Test video link
    },
    {
      id: 3,
      title: "Ad 3",
      targetUser: ["candidates", "recruiters"],
      scheduleDate: new Date("2023-10-10T10:00:00Z"),
      postedTill: new Date("2023-10-20T10:00:00Z"),
      file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Test audio link
    },
    {
      id: 4,
      title: "Ad 4",
      targetUser: ["candidates"],
      scheduleDate: new Date("2023-10-01T10:00:00Z"),
      postedTill: new Date("2023-10-10T10:00:00Z"),
      file: "https://placehold.co/600x400.png", // Direct link to a placeholder image
    },
  ];

  return (
    <Box>
      <Box sx={{ mt: 2, mb: 2 }}>
        <Stack direction={"row"} justifyContent={"space-between"}>
          <Typography variant="h6" gutterBottom>
            Posted Advertisements
          </Typography>

          {arr.length > 0 && (
            <Button
              size="small"
              variant="contained"
              onClick={() => setOpen(true)}
            >
              <AddIcon /> New Ad
            </Button>
          )}
        </Stack>
      </Box>
      <Grid2 container spacing={2}>
        {arr.length > 0 ? (
          arr.map((item, index) => (
            <Grid2 item xs={12} sm={6} md={4} key={index}>
              <AdvertisementCard ad={item} />
            </Grid2>
          ))
        ) : (
          <NoAdds />
        )}
      </Grid2>

      <PostNewAd open={open} onClose={() => setOpen(false)} />
    </Box>
  );
};

export default AdvertisementDashboard;
