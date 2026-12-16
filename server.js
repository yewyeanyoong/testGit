const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;

// Connects using the DATABASE_URL environment variable in Render
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Automatically creates tables and loads data from database/studentdb.sql on startup
async function initDatabase() {
  try {
    const sqlPath = path.join(__dirname, 'database', 'studentdb.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    await pool.query(sql);
    console.log('Database initialized successfully from studentdb.sql');
  } catch (err) {
    console.error('Database initialization note:', err.message);
  }
}
initDatabase();

// Serves index.html, page1.html, and other static files from your root folder
app.use(express.static(__dirname));
app.use(express.json());

app.get('/api/', (req, res) => {
  res.json({
    message: 'API is running',
    endpoints: ['/api/test-db']
  });
});

// Example route to test your database connection
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ connected: true, time: result.rows[0] });
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});
