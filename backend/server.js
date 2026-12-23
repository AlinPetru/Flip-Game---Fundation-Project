const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  }),
);

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Flip Game API is running!" });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// Test database connection
app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "Database connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database error:", error.message);
    res.status(500).json({ error: "Database connection failed" });
  }
});

// Get all cards
app.get("/api/cards", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, image_url, pair_key FROM cards ORDER BY id",
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching cards:", error.message);
    res.status(500).json({ error: "Failed to fetch cards" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
