const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.urlencoded({ extended: true }));

// 1. Connect to Render PostgreSQL using DATABASE_URL
const db = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

// 2. Automatically create the 'student' table if it doesn't exist yet
async function initDB() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS student (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100),
                age INT
            );
        `);
        console.log("Connected to PostgreSQL & verified 'student' table");
    } catch (err) {
        console.error("Database initialization error:", err);
    }
}
initDB();

// 3. Query and display students using results.rows
app.get("/", async (req, res) => {
    try {
        const results = await db.query("SELECT * FROM student");

        let output = "<h2>Student List</h2>";

        if (results.rows.length === 0) {
            output += "<p>No students found in the database yet.</p>";
        } else {
            results.rows.forEach(student => {
                output += `
                    ID: ${student.id}<br>
                    Name: ${student.name}<br>
                    Age: ${student.age}<br><br>
                `;
            });
        }

        res.send(output);
    } catch (err) {
        console.error(err);
        res.status(500).send("Database error: " + err.message);
    }
});

// 4. Use Render's assigned PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
