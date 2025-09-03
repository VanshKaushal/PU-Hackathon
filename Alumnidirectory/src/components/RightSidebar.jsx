import React from "react";

const RightSidebar = () => (
  <div style={{
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 1px 4px rgba(60,60,60,0.06)",
    padding: 28,
    minHeight: 320
  }}>
    <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 14 }}>Get Connected</div>
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 11, color: "#6b7280" }}>Upcoming Event</div>
      <div style={{ marginTop: 5, fontWeight: 600, color: "#1d4ed8" }}>Tech Career Webinar</div>
      <div style={{ fontSize: 11, color: "#9ca3af" }}>Dec 15, 2024 · 6:00 PM</div>
      <button style={{
        fontSize: 11,
        padding: "4px 20px",
        borderRadius: 7,
        background: "#e0e7ff",
        color: "#1d4ed8",
        marginTop: 7,
        border: "none"
      }}>RSVP</button>
    </div>
    <div>
      <div style={{ fontSize: 11, color: "#6b7280" }}>Available Mentors</div>
      <div style={{ marginTop: 8, fontWeight: 500 }}>Alex Thompson</div>
      <button style={{
        fontSize: 11,
        padding: "3px 14px",
        borderRadius: 7,
        background: "#fde68a",
        color: "#92400e",
        marginTop: 6,
        border: "none"
      }}>Request Mentorship</button>
    </div>
  </div>
);

export default RightSidebar;
