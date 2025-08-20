import axios from "axios";
import { toast } from "react-toastify";
import { HOSTED_API } from "./Global";

export function getResults(score) {
  if (Number(score) >= 32) {
    return "Passed";
  } else {
    return "Failed";
  }
}

export function formatRupees(amount) {
  if (amount == 0) {
    return "As per Industry Standards"; // Or return 0 or any default value
  }
  return Number(amount).toLocaleString("en-IN");
}

export function formatMobileNumber(mobileNumber) {
  // Convert the number to a string, if it's not already
  const numberStr = mobileNumber.toString();

  // Check if it's a valid 12-digit number
  if (numberStr.length !== 12 || isNaN(mobileNumber)) {
    return "Invalid number";
  }

  // Format: +91 93614 64185
  const countryCode = numberStr.slice(0, 2);
  const part1 = numberStr.slice(2, 7);
  const part2 = numberStr.slice(7);

  return `+${countryCode} ${part1} ${part2}`;
}

export const calculateCandidateScore = (candidate) => {
  let totalScore = 0;
  let wrongCount = 0;
  let aboveThirtyCount = 0;
  const questions = candidate?.Question;

  if (!Array.isArray(questions)) {
    console.warn(`Invalid or missing 'Question' for candidate:`, candidate);
    return {
      totalScore,
      wrongCount,
      aboveThirtyCount,
      finalScore: 0,

      mobile_number: candidate.mobile_number,
    };
  }

  questions.forEach((question) => {
    const percentage = parseFloat(question["similarity_percentage"]);
    if (isNaN(percentage)) {
      console.warn(
        `Invalid similarity_percentage for question:`,
        question["similarity_percentage"]
      );
      return;
    }

    if (percentage < 30) {
      wrongCount++;
    } else {
      totalScore += percentage;
      aboveThirtyCount++;
    }
  });

  const totalQuestions = questions.length;
  const finalScore = totalQuestions
    ? (totalScore / (totalQuestions * 100)) * 100
    : 0;

  return { totalScore, wrongCount, aboveThirtyCount, finalScore };
};

export const handleChangeStatus = async (value, jobId) => {
  const payload = {
    status_id: value,
    approved_status: 1,
  };

  try {
    const response = await axios.put(
      `${HOSTED_API}/${jobId}/update_status`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("x-access-token")}`, // Add Bearer token to the Authorization header
        },
      }
    );

    if (response.status === 200 || response.status === 201) {
      toast.success("Status changed");
    } else {
      toast.error("Failed to change status");
    }
  } catch (error) {
    console.error("Error updating status:", error);
    toast.error(
      error.response?.data?.message ||
        "An error occurred while updating the status"
    );
  }
};

// format phone number

export function formatPhoneNumber(phoneNumber) {
  // Convert the number to a string in case it's provided as a number
  const phoneStr = phoneNumber.toString();

  // Ensure the phone number starts with "91" (Indian country code)
  if (phoneStr.length === 12 && phoneStr.startsWith("91")) {
    // Split into country code and the rest of the phone number
    const countryCode = "+91";
    const localNumber = phoneStr.slice(2); // Remove first two digits (91)

    // Format the local number by inserting a space after the country code
    return `${countryCode} ${localNumber}`;
  } else {
    return "Invalid phone number";
  }
}
