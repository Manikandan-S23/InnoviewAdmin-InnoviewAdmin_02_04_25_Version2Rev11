import * as React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
  Stack,
  IconButton,
  Chip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const AdvertisementCard = ({ ad }) => {
  return (
    <Card>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            variant="h5"
            component="div"
            sx={{ fontFamily: "Arial", fontSize: "1.5rem" }}
          >
            {ad.title}
          </Typography>
          <IconButton color="error" aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Stack>
        <CardMedia
          component={
            ad.file.endsWith(".mp4")
              ? "video"
              : ad.file.endsWith(".mp3")
              ? "audio"
              : "img"
          }
          src={ad.file}
          controls
          alt={ad.title}
          style={{ height: 140, marginTop: 16 }}
        />
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2, fontFamily: "Arial", fontSize: "0.875rem" }}
        >
          Posted by: Name
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, fontFamily: "Arial", fontSize: "0.875rem" }}
        >
          Target users:
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          {ad.targetUser.map((user, index) => (
            <Chip
              key={index}
              label={user}
              sx={{
                bgcolor: "primary.light",
                color: "primary.contrastText",
              }}
            />
          ))}
        </Stack>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, fontFamily: "Arial", fontSize: "0.875rem" }}
        >
          Posted on: {ad.scheduleDate.toLocaleString()}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, fontFamily: "Arial", fontSize: "0.875rem" }}
        >
          Posted till: {ad.postedTill.toLocaleString()}
        </Typography>
        <Stack
          direction="row"
          justifyContent="center"
          sx={{ mt: 2, width: "100%" }}
        >
          <Button variant="outlined" color="primary" sx={{ width: "100%" }}>
            {ad.file.endsWith(".mp4") ? "Resume" : "Pause"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AdvertisementCard;
