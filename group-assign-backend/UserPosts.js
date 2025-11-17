//Matthew Elliott - 301424215
//November 14, 2025
//COMP229406 - Group Assignment
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
    {
        userMessage: {type: String, required: true}
    },
    { timestamps: true }
)

const UserPosts = mongoose.model("UserPosts", postSchema);

module.exports = UserPosts;