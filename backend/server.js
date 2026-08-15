const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "my_react_app_db",
  password: "123456",
  port: 5432,
});

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Test route to confirm DB connection
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ success: true, time: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});