import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UpdateDoctor() {
  const { id, name } = useParams();
  const [doctorname, setDoctorName] = useState(name);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/doctors/${id}`, { doctorname })
      .then(() => {
        setMessage("Doctor updated successfully!");
        setTimeout(() => navigate("/"), 1500);
      })
      .catch(() => setMessage("Error updating doctor"));
  };

  return (
    <div style={styles.page}>
      
      <div style={styles.card}>
        <h1 style={styles.heading}>Update Doctor</h1>

        {message && (
          <div style={styles.message}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          
          <label style={styles.label}>Doctor Name</label>

          <input
            type="text"
            value={doctorname}
            onChange={(e) => setDoctorName(e.target.value)}
            style={styles.input}
            placeholder="Enter doctor name"
          />

          <div style={styles.buttonContainer}>
            <button type="submit" style={styles.button}>
              Update
            </button>

            <button 
              type="button" 
              style={styles.cancelButton}
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e3a8a)", 
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    width: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#0f172a",
    fontSize: "24px",
    fontWeight: "600",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "8px",
    fontSize: "14px",
    color: "#374151",
    fontWeight: "500",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    marginBottom: "20px",
    fontSize: "14px",
    outline: "none",
    transition: "0.3s",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
  },
  button: {
    flex: 1,
    padding: "12px",
    background: "#1e3a8a", 
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s",
  },
  cancelButton: {
    flex: 1,
    padding: "12px",
    background: "#e5e7eb",
    color: "#111",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
  },
  message: {
    background: "#e0f2fe",
    color: "#0369a1",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "15px",
    textAlign: "center",
    fontSize: "14px",
  },
};

export default UpdateDoctor;