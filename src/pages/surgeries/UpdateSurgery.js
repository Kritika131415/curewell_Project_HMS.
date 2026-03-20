import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UpdateSurgery() {
  const { id, doctorId, date, start, end, category } = useParams();
  const [starttime, setStartTime] = useState(start);
  const [endtime, setEndTime] = useState(end);
  const [surgerycategory, setCategory] = useState(category);
  const [specializations, setSpecializations] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Fetch specialization list for dropdown
  useEffect(() => {
    axios.get("http://localhost:5000/api/specializations")
      .then(res => setSpecializations(res.data))
      .catch(err => console.error(err));
  }, []);

  // Submit update
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/surgeries/${id}`, {
      starttime,
      endtime,
      surgerycategory
    })
      .then(() => {
        setMessage("Surgery updated successfully!");
        setTimeout(() => navigate("/todays-surgery"), 1500);
      })
      .catch(() => setMessage("Error updating surgery"));
  };

  return (
    <div style={{ width: "90%", margin: "auto", marginTop: "40px" }}>
      <h2 style={{ textAlign: "center", fontSize: "28px" }}>Update Surgery</h2>
      {message && (
        <div style={{ background: "lightgreen", padding: "15px", marginBottom: "20px", textAlign: "center", fontSize: "18px" }}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        
        {/* Read-only Doctor ID */}
        <label style={{ fontSize: "18px", marginBottom: "10px" }}>Doctor ID:</label>
        <input 
          type="text" 
          value={doctorId} 
          readOnly 
          style={{ width: "50%", padding: "10px", fontSize: "16px", marginBottom: "20px", background: "#f9f9f9" }}
        />

        {/* Read-only Date */}
        <label style={{ fontSize: "18px", marginBottom: "10px" }}>Date:</label>
        <input 
          type="text" 
          value={date} 
          readOnly 
          style={{ width: "50%", padding: "10px", fontSize: "16px", marginBottom: "20px", background: "#f9f9f9" }}
        />

        {/* Editable Start Time */}
        <label style={{ fontSize: "18px", marginBottom: "10px" }}>Start Time:</label>
        <input 
          type="text" 
          value={starttime} 
          onChange={(e) => setStartTime(e.target.value)} 
          style={{ width: "50%", padding: "10px", fontSize: "16px", marginBottom: "20px" }}
        />

        {/* Editable End Time */}
        <label style={{ fontSize: "18px", marginBottom: "10px" }}>End Time:</label>
        <input 
          type="text" 
          value={endtime} 
          onChange={(e) => setEndTime(e.target.value)} 
          style={{ width: "50%", padding: "10px", fontSize: "16px", marginBottom: "20px" }}
        />

        {/* Dropdown for Category */}
        <label style={{ fontSize: "18px", marginBottom: "10px" }}>Category:</label>
        <select 
          value={surgerycategory} 
          onChange={(e) => setCategory(e.target.value)} 
          style={{ width: "50%", padding: "10px", fontSize: "16px", marginBottom: "20px" }}
        >
          {specializations.map(spec => (
            <option key={spec.specializationcode} value={spec.specializationcode}>
              {spec.specializationname}
            </option>
          ))}
        </select>

        {/* Submit Button */}
        <button 
          type="submit" 
          style={{ background: "#2196F3", color: "white", padding: "12px 25px", fontSize: "18px", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Update Surgery
        </button>
      </form>
    </div>
  );
}

export default UpdateSurgery;
