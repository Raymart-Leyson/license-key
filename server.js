const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { generateKey, useKey } = require("./controllers/keyController");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
app.post("/generate", generateKey);
app.post("/activate", useKey);

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
