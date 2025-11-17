//Matthew Elliott - 301424215
//November 14, 2025
//COMP229406 - Group Assignment
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        email: {type: String, required: true, unique: true, lowercase: true, trim: true},
        username: {type: String, required: true, trim: true},
        passwordHash: {type: String, required: true}
    },
    { timestamps: true }
)

const Users = mongoose.model("Users", userSchema)

module.exports = Users