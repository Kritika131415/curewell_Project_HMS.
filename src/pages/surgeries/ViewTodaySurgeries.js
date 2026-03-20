import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ViewTodaySurgeries() {
  const [surgeries, setSurgeries] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/surgeries")
      .then(res => setSurgeries(res.data))
      .catch(err => console.error("Error fetching surgeries:", err));
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "short",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "";
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const tableStyle = { width: "100%", borderCollapse: "collapse", marginTop: "30px", fontSize: "18px" };
  const thStyle = { background: "#f0f0f0", textAlign: "left", padding: "15px", fontWeight: "bold" };
  const tdStyle = { padding: "15px", borderBottom: "1px solid #ddd" };
  const buttonStyle = { padding: "10px 20px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px", marginRight: "10px" };

  return (
    <div style={{ width: "90%", margin: "auto" }}>
      <h2 style={{ textAlign: "center", fontSize: "28px" }}>View Surgeries</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Surgery ID</th>
            <th style={thStyle}>Doctor ID</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Start Time</th>
            <th style={thStyle}>End Time</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {surgeries.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: "20px", fontSize: "18px" }}>
                No surgeries scheduled today
              </td>
            </tr>
          ) : (
            surgeries.map(s => (
              <tr key={s.surgeryid}>
                <td style={tdStyle}>{s.surgeryid}</td>
                <td style={tdStyle}>{s.doctorid}</td>
                <td style={tdStyle}>{formatDate(s.surgerydate)}</td>
                <td style={tdStyle}>{formatTime(s.starttime)}</td>
                <td style={tdStyle}>{formatTime(s.endtime)}</td>
                <td style={tdStyle}>{s.surgerycategory}</td>
                <td style={tdStyle}>
                  <Link to={`/update-surgery/${s.surgeryid}/${s.doctorid}/${s.surgerydate}/${s.starttime}/${s.endtime}/${s.surgerycategory}`}>
                    <button style={{ ...buttonStyle, background: "#4CAF50", color: "white" }}>Edit</button>
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewTodaySurgeries;
