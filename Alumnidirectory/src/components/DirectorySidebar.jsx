import React from "react";

const DirectorySidebar = () => (
  <div style={{
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 1px 4px rgba(60,60,60,0.06)",
    padding: 28,
    minHeight: 320,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start"
  }}>
    <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 14 }}>Directory</div>
    <input
      type="text"
      placeholder="Search alumni…"
      style={{
        borderRadius: 6,
        padding: "7px 10px",
        border: "1px solid #e5e7eb",
        width: "100%",
        marginBottom: 14,
      }}
    />
    <div>
      <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 3 }}>Filter by Batch</div>
      <select style={{ borderRadius: 5, padding: "5px 5px", border: "1px solid #e5e7eb", width: 70 }}>
        <option>All</option>
        <option>2018</option>
        <option>2019</option>
      </select>
    </div>
    <div style={{ color: "#bdbdbd", fontSize: 12, marginTop: 14 }}>Example filters and controls</div>
  </div>
);

export default DirectorySidebar;
