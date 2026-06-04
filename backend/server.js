// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");

// const courseRoutes = require("./routes/courseRoutes");
// const enquiryRoutes = require("./routes/enquiryRoutes");

// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Backend server is running");
// });

// app.use("/api/courses", courseRoutes);
// app.use("/api/enquiries", enquiryRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();
const courseRoutes = require("./routes/courseRoutes");

const enquiryRoutes = require("./routes/enquiryRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enquiries", require("./routes/enquiryRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/batches", require("./routes/batchRoutes"));
// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});