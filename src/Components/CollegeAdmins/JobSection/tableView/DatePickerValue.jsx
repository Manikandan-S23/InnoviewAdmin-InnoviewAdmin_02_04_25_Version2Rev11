import React from "react";
import { Box, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers";

const DatePickerValue = ({ from, to, setFrom, setTo }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
        <DatePicker
          label="From"
          value={from}
          onChange={(newValue) => setFrom(newValue)}
          renderInput={(params) => <TextField {...params} />}
        />
        <DatePicker
          label="To"
          value={to}
          onChange={(newValue) => setTo(newValue)}
          renderInput={(params) => <TextField {...params} />}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default DatePickerValue;
