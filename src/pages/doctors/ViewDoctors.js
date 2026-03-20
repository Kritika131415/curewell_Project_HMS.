import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);

  // Fetch doctors from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/doctors")
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  // Delete doctor by ID
  const deleteDoctor = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/doctors/${id}`);
      setDoctors(doctors.filter(d => d.doctorid !== id));
      alert("Doctor deleted successfully!");
    } catch (err) {
      console.error("Error deleting doctor:", err);
      alert("Failed to delete doctor");
    }
  };

  // Styling
  const tableStyle = { width: "100%", borderCollapse: "collapse", marginTop: "30px", fontSize: "18px" };
  const thStyle = { background: "#f0f0f0", textAlign: "left", padding: "15px", fontWeight: "bold" };
  const tdStyle = { padding: "15px", borderBottom: "1px solid #ddd" };
  const buttonStyle = { padding: "10px 20px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px", marginRight: "10px" };

  return (
    <div style={{ width: "90%", margin: "auto" }}>
      <h2 style={{ textAlign: "center", fontSize: "28px" }}>View Doctors</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Doctor ID</th>
            <th style={thStyle}>Doctor Name</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map(doc => (
            <tr key={doc.doctorid}>
              <td style={tdStyle}>{doc.doctorid}</td>
              <td style={tdStyle}>{doc.doctorname}</td>
              <td style={tdStyle}>
                <Link to={`/update-doctor/${doc.doctorid}/${doc.doctorname}`}>
                  <button style={{ ...buttonStyle, background: "#4CAF50", color: "white" }}>Edit</button>
                </Link>
                <button 
                  style={{ ...buttonStyle, background: "#151b3c", color: "white" }} 
                  onClick={() => deleteDoctor(doc.doctorid)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewDoctors;
