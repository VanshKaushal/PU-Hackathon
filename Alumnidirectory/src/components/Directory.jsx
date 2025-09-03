import React, { useState } from "react";
import DirectorySidebar from "./DirectorySidebar";
import AlumniTile from "./AlumniTile";
import AlumniDetails from "./AlumniDetails";
import RightSidebar from "./RightSidebar";
// Sample alumni data for demonstration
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
  },
  // Add more alumni objects here...
];

const Directory = () => {
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  return (
    <div className="flex bg-[#faf9f6] min-h-screen">
      {/* Left sidebar */}
      <div className="w-1/4 p-6">
        <DirectorySidebar />
      </div>

      {/* Main directory grid */}
      <div className="flex-1 px-4 pt-8 pb-4">
        <div className="grid grid-cols-2 gap-6">
          {alumniList.map(alumni => (
            <AlumniTile
              key={alumni.id}
              alumni={alumni}
              onClick={() => setSelectedAlumni(alumni)}
            />
          ))}
        </div>
        {/* Overlay alumni details modal */}
        {selectedAlumni && (
          <AlumniDetails
            alumni={selectedAlumni}
            onClose={() => setSelectedAlumni(null)}
          />
        )}
      </div>

      {/* Right sidebar */}
      <div className="w-1/4 p-6">
        <RightSidebar />
      </div>
    </div>
  );
};

export default Directory;
