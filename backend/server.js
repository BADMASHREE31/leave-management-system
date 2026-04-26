const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const leaveRoutes = require("./routes/leaveRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/api/leaves", leaveRoutes);
app.use("/api/auth", authRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/leaveDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});