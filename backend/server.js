const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("TaskFlow Pro API Running");
});

// Auth Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Project Routes
app.use("/api/projects", require("./routes/projectRoutes"));

// Task Routes
app.use("/api/tasks", require("./routes/taskRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});