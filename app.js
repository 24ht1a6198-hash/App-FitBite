const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/fitbite")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    goal: String
});

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
    res.send("FitBite Backend Running");
});

app.post("/user", async (req, res) => {
    try {
        console.log("DATA RECEIVED:", req.body);

        const user = new User(req.body);
        await user.save();

        res.json({ message: "User saved successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

module.exports = app;