const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = 8081;

app.use(express.json());

const DB_URI = "mongodb+srv://jen_henry:XpBTFEPOKXSXgEmv@comp3104.hvav5ji.mongodb.net/?retryWrites=true&w=majority&appName=Comp3104";

mongoose.connect(DB_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.log("MongoDB connection error:", err));

app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    const result = await user.save();
    res.status(201).json(result);
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      res.status(400).json({ errors: messages });
    } else if (err.code === 11000) {
      res.status(400).json({ error: "Email already exists" });
    } else {
      res.status(500).json({ error: "Server error" });
    }
  }
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
