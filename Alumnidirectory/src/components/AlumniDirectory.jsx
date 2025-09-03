import React, { useState } from "react";
import DirectorySidebar from "./DirectorySidebar";
import AlumniTile from "./AlumniTile";
import AlumniDetails from "./AlumniDetails";
import RightSidebar from "./RightSidebar";

const alumniList = [
  {
    id: 1,
    name: "Alex Smith",
    batchYear: 2018,
    degree: "B.Tech",
    major: "Computer Science",
    email: "alex@email.com",
    phone: "555-1234",
    address: "Los Angeles, USA",
    jobTitle: "Eng Manager",
    company: "Google",
    industry: "Technology",
    social: {
      linkedin: "https://linkedin.com/in/alexsmith",
      twitter: "https://twitter.com/alexsmith"
    }
  },
  {
    id: 2,
    name: "Priya Gandhi",
    batchYear: 2019,
    degree: "B.Des",
    major: "Product Design",
    email: "priya@xyz.com",
    phone: "555-6789",
    address: "Mumbai, India",
    jobTitle: "UX Lead",
    company: "Airbnb",
    industry: "Design",
    social: {
      linkedin: "https://linkedin.com/in/priyagandhi",
      instagram: "https://instagram.com/priyagandhi"
    }
  }
];

const AlumniDirectory = () => {
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#faf9f6" }}>
      {/* Left sidebar */}
      <div style={{ width: "25%", padding: 24 }}>
        <DirectorySidebar />
      </div>
      {/* Main grid */}
      <div style={{ flex: 1, padding: "32px 16px 16px 16px", position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 24,
          }}
        >
          {alumniList.map((alumni) => (
            <AlumniTile
              key={alumni.id}
              alumni={alumni}
              onClick={() => setSelectedAlumni(alumni)}
            />
          ))}
        </div>
        {selectedAlumni && (
          <AlumniDetails alumni={selectedAlumni} onClose={() => setSelectedAlumni(null)} />
        )}
      </div>
      {/* Right sidebar */}
      <div style={{ width: "25%", padding: 24 }}>
        <RightSidebar />
      </div>
    </div>
  );
};

export default AlumniDirectory;
