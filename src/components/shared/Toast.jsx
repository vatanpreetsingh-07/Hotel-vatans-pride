import React from "react";

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "#3a1c2e",
        color: "#f4eee0",
        padding: "10px 20px",
        fontSize: 13,
        fontWeight: 500,
        textAlign: "center",
      }}
    >
      {message}
    </div>
  );
}
