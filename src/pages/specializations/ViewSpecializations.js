import React, { useEffect, useState } from "react";
import axios from "axios";

function ViewSpecializations() {
  const [specializations, setSpecializations] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/specializations")
      .then(res => setSpecializations(res.data))
      .catch(err => console.error(err));
  }, []);

  const viewDoctorsBySpec = (code) => {
    axios.get(`http://localhost:5000/api/doctor-specializations`)
      .then(res => {
        const filtered = res.data.filter(ds => ds.specializationcode === code);
        if (filtered.length === 0) {
          alert(`No doctors found for specialization ${code}`);
        } else {
          alert(`Doctors in ${code}: \n` + filtered.map(f => f.doctorname).join(", "));
        }
      })
      .catch(err => console.error(err));
  };

  const tableStyle = { width: "100%", borderCollapse: "collapse", marginTop: "30px", fontSize: "18px" };
  const thStyle = { background: "#f0f0f0", textAlign: "left", padding: "15px", fontWeight: "bold" };
  const tdStyle = { padding: "15px", borderBottom: "1px solid #ddd" };
  const buttonStyle = { padding: "10px 20px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px", marginRight: "10px" };

  return (
    <div style={{ width: "90%", margin: "auto" }}>
      <h2 style={{ textAlign: "center", fontSize: "28px" }}>View Specializations</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Specialization Code</th>
            <th style={thStyle}>Specialization Name</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {specializations.map(spec => (
            <tr key={spec.specializationcode}>
              <td style={tdStyle}>{spec.specializationcode}</td>
              <td style={tdStyle}>{spec.specializationname}</td>
              <td style={tdStyle}>
                <button 
                  style={{ ...buttonStyle, background: "#151b3c", color: "white" }} 
                  onClick={() => viewDoctorsBySpec(spec.specializationcode)}
                >
                  View Doctors
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewSpecializations;
