import React from "react";

const ViewSelection = ({ view, setView }) => {
  return (
    <svg
      width="70"
      height="31"
      viewBox="0 0 70 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Rectangle */}
      <rect
        x="0.5"
        y="0.5"
        width="68.3334"
        height="29.6667"
        rx="5.5"
        stroke="black"
        strokeOpacity="0.12" // Corrected camelCase
      />

      {/* Card View Button */}
      <g
        onClick={() => setView("card")}
        cursor="pointer"
        aria-label="Card View"
      >
        <rect
          x="6"
          y="6.33398"
          width="7.92"
          height="7.92"
          fill={view === "card" ? "black" : "#D9D9D9"}
        />
        <rect
          x="6"
          y="16.4121"
          width="7.92"
          height="7.92"
          fill={view === "card" ? "black" : "#D9D9D9"}
        />
        <rect
          x="16.0801"
          y="6.33398"
          width="7.92"
          height="7.92"
          fill={view === "card" ? "black" : "#D9D9D9"}
        />
        <rect
          x="16.0801"
          y="16.4121"
          width="7.92"
          height="7.92"
          fill={view === "card" ? "black" : "#D9D9D9"}
        />
      </g>

      {/* Divider Line */}
      <path d="M32 7.83398V22.834" stroke="black" />

      {/* Table View Button */}
      <g
        onClick={() => setView("table")}
        cursor="pointer"
        aria-label="Table View"
      >
        <path
          d="M42.3333 6H61C61.6188 6 62.2123 6.24583 62.6499 6.68342C63.0875 7.121 63.3333 7.71449 63.3333 8.33333V22.3333C63.3333 22.9522 63.0875 23.5457 62.6499 23.9832C62.2123 24.4208 61.6188 24.6667 61 24.6667H42.3333C41.7145 24.6667 41.121 24.4208 40.6834 23.9832C40.2458 23.5457 40 22.9522 40 22.3333V8.33333C40 7.71449 40.2458 7.121 40.6834 6.68342C41.121 6.24583 41.7145 6 42.3333 6ZM52.8333 17.6667V22.3333H61V17.6667H52.8333ZM42.3333 17.6667V22.3333H50.5V17.6667H42.3333ZM52.8333 10.6667V15.3333H61V10.6667H52.8333ZM42.3333 10.6667V15.3333H50.5V10.6667H42.3333Z"
          fill={view === "table" ? "black" : "#D9D9D9"}
        />
      </g>
    </svg>
  );
};

export default ViewSelection;
