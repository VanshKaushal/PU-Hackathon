import React from "react";

const AlumniTile = ({ alumni, onClick }) => (
  <div
    onClick={onClick}
    style={{
      cursor: "pointer",
      borderRadius: "18px",
      background: "#fff",
      boxShadow: "0 1px 4px rgba(60,60,60,0.06)",
      padding: 24,
      border: "1px solid #ececec",
      transition: "box-shadow 0.15s",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
      <div
        style={{
          width: 42,
          height: 42,
          background: "#fbbf24",
          borderRadius: "50%",
          color: "#fff",
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 21,
          marginRight: 14,
        }}
      >
        {alumni.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()}
      </div>
      <div>
        <div style={{ fontWeight: 600 }}>{alumni.name}</div>
        <div style={{ fontSize: 12, color: "#6b7280" }}>Class of {alumni.batchYear}</div>
      </div>
    </div>
    <div style={{ fontSize: 15, fontWeight: 500 }}>{alumni.major}</div>
    <div style={{ fontSize: 12, color: "#9ca3af" }}>{alumni.degree}</div>
  </div>
);

export default AlumniTile;
