import React from "react";

export default function StarRow({ value, onChange, readOnly, size }) {
  const s = size || 20;
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          onClick={() => !readOnly && onChange && onChange(n)}
          style={{
            fontSize: s,
            cursor: readOnly ? "default" : "pointer",
            color: n <= value ? "#b9924f" : "#d8cbaa",
            lineHeight: 1,
          }}
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}
