import React from "react";

const cardStyle = {
  position: "fixed",
  top: "50%",
  left: "50%",
  zIndex: 1001,
  transform: "translate(-50%, -50%)",
  width: 400,
  background: "#fff",
  borderRadius: 24,
  boxShadow: "0 8px 32px rgba(60,60,60,0.09)",
  padding: 32,
  border: "2px solid #e5e7eb",
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 1000,
  background: "rgba(0,0,0,0.1)",
  backdropFilter: "blur(6px)",
};

const AlumniDetails = ({ alumni, onClose }) => (
  <>
    <div style={overlayStyle} onClick={onClose} />
    <div style={cardStyle}>
      <button
        style={{
          position: "absolute",
          top: 13,
          right: 22,
          fontSize: 22,
          color: "#9ca3af",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>
      <div style={{ display: "flex", gap: 22, alignItems: "center", marginBottom: 24 }}>
        <div
          style={{
            width: 62,
            height: 62,
            background: "#fbbf24",
            borderRadius: "50%",
            color: "#fff",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 31,
          }}
        >
          {alumni.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{alumni.name}</div>
          <div style={{ fontSize: 14, color: "#636363" }}>
            Class of {alumni.batchYear}
          </div>
          <div style={{ fontSize: 13, color: "#bcbcbc" }}>
            {alumni.degree} &middot; {alumni.major}
          </div>
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 700, color: "#4b5563", marginBottom: 2 }}>Contact</div>
        <div style={{ fontSize: 13, lineHeight: 1.6 }}>
          <div>
            Email:{" "}
            <a href={`mailto:${alumni.email}`} style={{ color: "#2563eb" }}>
              {alumni.email}
            </a>
          </div>
          <div>
            Phone:{" "}
            <a href={`tel:${alumni.phone}`} style={{ color: "#2563eb" }}>
              {alumni.phone}
            </a>
          </div>
          <div>
            Address: {alumni.address}
          </div>
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 700, color: "#4b5563", marginBottom: 2 }}>Career</div>
        <div style={{ fontSize: 13, lineHeight: 1.6 }}>
          <div>Job Title: {alumni.jobTitle}</div>
          <div>Company: {alumni.company}</div>
          <div>Industry: {alumni.industry}</div>
        </div>
      </div>
      <div>
        <div style={{ fontWeight: 700, color: "#4b5563", marginBottom: 2 }}>Social</div>
        <div style={{ display: "flex", gap: 10 }}>
          {alumni.social?.linkedin && (
            <a href={alumni.social.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", textDecoration: "underline" }}>
              LinkedIn
            </a>
          )}
          {alumni.social?.twitter && (
            <a href={alumni.social.twitter} target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6", textDecoration: "underline" }}>
              Twitter
            </a>
          )}
          {alumni.social?.instagram && (
            <a href={alumni.social.instagram} target="_blank" rel="noopener noreferrer" style={{ color: "#e11d48", textDecoration: "underline" }}>
              Instagram
            </a>
          )}
        </div>
      </div>
    </div>
  </>
);

export default AlumniDetails;
