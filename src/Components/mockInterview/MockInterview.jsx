import React, { useState } from "react";
import MockInterviewDetails from "./MockInterviewDetails";

const MockInterview = () => {
  const [interviews, setInterviews] = useState([]);
  return (
    <>
      <MockInterviewDetails />
    </>
  );
};

export default MockInterview;
