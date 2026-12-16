const express = require("express");
const path = require("path");
const { Pool } = require("pg");

const app = express();
app.use(express.urlencoded({ extended: true }));

const db = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

// Serves index.html when visiting https://testgit-hk72.onrender.com/
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "index.html"));
});

// Runs when user clicks <a href="/students">
app.get("/api", async (req, res) => {
    try {
        const results = await db.query("SELECT * FROM student");
        let output = "<h2>Student List</h2>";

        if (results.rows.length === 0) {
            output += "<p>No students found in the database yet.</p>";
        } else {
            results.rows.forEach(student => {
                output += `ID: ${student.id}<br>Name: ${student.name}<br>Age: ${student.age}<br><br>`;
            });
        }
        res.send(output);
    } catch (err) {
        res.status(500).send("Database error: " + err.message);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
