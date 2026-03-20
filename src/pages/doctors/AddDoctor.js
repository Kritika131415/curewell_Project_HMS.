import React, { useState } from "react";
import axios from "axios";

function AddDoctor() {
  const [doctorname, setDoctorName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctorname.trim()) {
      setMessage("Doctor name is required");
      return;
    }

    axios.post("http://localhost:5000/api/add-doctors", { doctorname })
      .then(() => {
        setMessage("Doctor successfully added!");
        setDoctorName("");
      })
      .catch(() => setMessage("Error adding doctor"));
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>
        <h1 style={styles.heading}>Add Doctor</h1>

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
            placeholder="Enter doctor name"
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Add Doctor
          </button>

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
  },
  button: {
    padding: "12px",
    background: "#1e3a8a",
    color: "#fff",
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

export default AddDoctor;