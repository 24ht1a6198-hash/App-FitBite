const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: String,
    weight: Number,
    water: Number,
    activity: String
});

module.exports = mongoose.model("User", UserSchema);