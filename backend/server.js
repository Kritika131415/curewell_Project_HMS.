// server.js
// CureWell Hospital Backend (PostgreSQL)

const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

//  PostgreSQL connection
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: 'Kritika@123',
    port: 5432,
});

//  Test connection
(async () => {
    try {
        await pool.query('SELECT 1');
        console.log(" Connected to PostgreSQL");
    } catch (err) {
        console.log(" Connection error:", err.message);
    }
})();

//  HOME 
app.get('/', (req, res) => {
    res.send(" Hospital Backend Running");
});

//  GET ALL DOCTORS 
app.get('/api/doctors', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM curewell.doctor');
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching doctors");
    }
});

//  GET ALL SPECIALIZATIONS 
app.get('/api/specializations', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM curewell.specialization');
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching specializations");
    }
});

//  GET ALL DOCTOR-SPECIALIZATIONS 
app.get('/api/doctor-specializations', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT ds.doctorid, d.doctorname, ds.specializationcode, s.specializationname, ds.specializationdate
            FROM curewell.doctor_specialization ds
            JOIN curewell.doctor d ON ds.doctorid = d.doctorid
            JOIN curewell.specialization s ON ds.specializationcode = s.specializationcode
            ORDER BY ds.doctorid, ds.specializationdate
        `);
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching doctor specializations");
    }
});

//  GET TODAY'S SURGERIES 
app.get('/api/surgeries/today', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM curewell.surgery
            WHERE surgerydate = CURRENT_DATE
        `);
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching today's surgeries");
    }
});

//  GET ALL SURGERIES 
app.get('/api/surgeries', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM curewell.surgery');
        res.json(result.rows);
    } catch (err) {
        console.log(err);
        res.status(500).send("Error fetching surgeries");
    }
});

// ADD DOCTOR 
app.post('/api/add-doctors', async (req, res) => {
    try {
        const { doctorname } = req.body;

        if (!doctorname) {
            return res.status(400).send("Doctor name required");
        }

        await pool.query(
            'INSERT INTO curewell.doctor (doctorname) VALUES ($1)',
            [doctorname]
        );

        res.send(" Doctor added");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error adding doctor");
    }
});

//  UPDATE DOCTOR 
app.put('/api/doctors/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { doctorname } = req.body;

        await pool.query(
            'UPDATE curewell.doctor SET doctorname=$1 WHERE doctorid=$2',
            [doctorname, id]
        );

        res.send(" Doctor updated");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating doctor");
    }
});

//  DELETE DOCTOR 
app.delete('/api/doctors/:id', async (req, res) => {
    try {
        const id = req.params.id;

        await pool.query(
            'DELETE FROM curewell.doctor WHERE doctorid=$1',
            [id]
        );

        res.send(" Doctor deleted");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error deleting doctor");
    }
});

//  UPDATE SURGERY 
app.put('/api/surgeries/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { starttime, endtime } = req.body;

        await pool.query(
            `UPDATE curewell.surgery
             SET starttime=$1, endtime=$2
             WHERE surgeryid=$3`,
            [starttime, endtime, id]
        );

        res.send(" Surgery updated");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating surgery");
    }
});

//  START SERVER 
app.listen(5000, () => {
    console.log("=====================================");
    console.log(" Server running: http://localhost:5000");
    console.log("Doctors API: http://localhost:5000/api/doctors");
    console.log("Specializations API: http://localhost:5000/api/specializations");
    console.log("Doctor-Specializations API: http://localhost:5000/api/doctor-specializations");
    console.log("Surgeries API: http://localhost:5000/api/surgeries");
    console.log("=====================================");
});






















