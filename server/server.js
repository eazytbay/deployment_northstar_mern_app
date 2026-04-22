const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const inquiryRoutes = require("./routes/inquiryRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const publicDir = path.join(__dirname, "public");
const publicIndex = path.join(publicDir, "index.html");

connectDB().catch((error) => {
  console.error("Database connection failed:", error.message);
  process.exit(1);
});

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(
  cors({
    origin: process.env.CLIENT_URL || true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Northstar API is running.",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/inquiries", inquiryRoutes);

if (fs.existsSync(publicIndex)) {
  app.use(express.static(publicDir));

  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(publicIndex);
  });
}

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Resource not found."
  });
});

app.use((error, req, res, next) => {
  console.error("Unhandled server error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
