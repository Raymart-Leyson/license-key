require("dotenv").config(); // MUST BE first

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { useKey } = require("./controllers/keyController");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

// Only activate endpoint
app.post("/activate", useKey);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
