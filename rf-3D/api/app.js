/* eslint-disable prettier/prettier */

const express = require("express");
const mongoSanitize = require("express-mongo-sanitize");
const cors = require("cors");
const path = require("path");

const authRoute = require("../routes/auth");
const userRoute = require("../routes/user");
const ravenRoute = require("../routes/raven");
const assetsRoute = require("../routes/assets");

const app = express();

// Load environment variables
require("dotenv").config({
  path: path.resolve(process.cwd(), "config.env"),
});

// ======================
// Middleware
// ======================

// Enable CORS
app.use(cors());

// Parse JSON
app.use(express.json({ limit: "10mb" }));

// Prevent NoSQL Injection
app.use(mongoSanitize());

// Serve static files
app.use(express.static("public"));

// ======================
// Root Route
// ======================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RF-3D API is running successfully 🚀",
    version: "1.0.0",
  });
});

// ======================
// API Routes
// ======================

app.use("/api/raven", ravenRoute);
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/assets", assetsRoute);

// ======================
// Production
// ======================

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "..", "client", "build")));

  app.get("*", (req, res) => {
    res.sendFile(
      path.resolve(__dirname, "..", "client", "build", "index.html")
    );
  });
}

// ======================
// 404 Handler
// ======================

app.all("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.originalUrl}' not found.`,
  });
});

module.exports = app;