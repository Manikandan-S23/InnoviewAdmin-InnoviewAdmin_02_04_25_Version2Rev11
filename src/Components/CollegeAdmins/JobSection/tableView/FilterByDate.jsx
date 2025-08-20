import React, { useState } from "react";
import { Box, Button, Popover, MenuItem } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DatePickerValue from "./DatePickerValue";
import dayjs from "dayjs";

const FilterByDate = ({ onDateChange }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [from, setFrom] = useState(null);
  const [to, setTo] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("Any Date");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleFilterSelect = (filter) => {
    let start = null;
    let end = null;

    switch (filter) {
      case "Today":
        start = dayjs().startOf("day");
        end = dayjs().endOf("day");
        break;
      case "Yesterday":
        start = dayjs().subtract(1, "day").startOf("day");
        end = dayjs().subtract(1, "day").endOf("day");
        break;
      case "This month":
        start = dayjs().startOf("month");
        end = dayjs().endOf("month");
        break;
      case "Past month":
        start = dayjs().subtract(1, "month").startOf("month");
        end = dayjs().subtract(1, "month").endOf("month");
        break;
      case "Past 3 months":
        start = dayjs().subtract(3, "month").startOf("month");
        end = dayjs().endOf("month");
        break;
      case "Any Date":
        start = null;
        end = null;
        break;
      default:
        break;
    }

    setSelectedFilter(filter);
    onDateChange({ filter, start, end }); // Notify parent about the selected filter
    handleClose(); // Close the popover
  };

  const handleDateChange = () => {
    if (from && to) {
      setSelectedFilter("Between Dates");
      onDateChange({ filter: "Between Dates", start: from, end: to }); // Notify parent about the selected date range
    }
  };

  const open = Boolean(anchorEl);
  const id = open ? "date-filter-popover" : undefined;

  return (
    <>
      <Button
        variant="contained"
        startIcon={<CalendarMonthIcon />}
        onClick={handleClick}
        sx={{ backgroundColor: "#288eaf" }}
        // sx={{
        //   backgroundColor: "#288ea",
        //   color: "#fff",
        //   borderRadius: 2,
        // }}
      >
        {selectedFilter}
      </Button>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Box sx={{ p: 2, width: 350 }}>
          <DatePickerValue
            from={from}
            to={to}
            setFrom={(date) => {
              setFrom(date);
              handleDateChange(); // Trigger filtering when "from" is selected
            }}
            setTo={(date) => {
              setTo(date);
              handleDateChange(); // Trigger filtering when "to" is selected
            }}
          />

          <MenuItem onClick={() => handleFilterSelect("Any Date")}>
            Any Date
          </MenuItem>
          <MenuItem onClick={() => handleFilterSelect("Today")}>Today</MenuItem>
          <MenuItem onClick={() => handleFilterSelect("Yesterday")}>
            Yesterday
          </MenuItem>
          <MenuItem onClick={() => handleFilterSelect("This month")}>
            This Month
          </MenuItem>
          <MenuItem onClick={() => handleFilterSelect("Past month")}>
            Past Month
          </MenuItem>
          <MenuItem onClick={() => handleFilterSelect("Past 3 months")}>
            Past 3 Months
          </MenuItem>
        </Box>
      </Popover>
    </>
  );
};

export default FilterByDate;
