// //Matthew Elliott - 301424215
// //November 14, 2025
// //COMP229406 - Group Assignment

const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const app = express();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const Users = require("./Users");
const Posts = require("./UserPosts")
const cors = require("cors");

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB Connected");
  })
  .catch((e) => {
    console.error("error", e);
  });

// Creating the token on sign-in
const signAccessToken = (userid) => {
  console.log("Signing Access Token for userId: ", userid);
  console.log("JWT", process.env.JWT_SECRET);
  console.log("JWT_EXPIRES_IN", process.env.JWT_EXPIRES_IN);
  const token =  jwt.sign({ sub: userid }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  console.log("token generated", token);
  return token;
};

// Authenticating the token
const requireAuth = (req, res, next) => {
    try{

        const token = req.headers.token;
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        const userid = payload.sub;
        req.userid = userid;
        return next();
    }
    catch(error)
    {
        
        return res.status(401).json({error: "Invalid Token"})
    }

}

app.post("/signup", async (req, res) => {
  try {
    const { email, password, username } = req.body;
    if (!email || !password || !username) {
      return res
        .status(400)
        .json({ error: "The E-mail or Password or Username is missing!" });
    }
    const exists = await Users.findOne({ email });
    if (exists) {
      return res.status(400).json({ error: "That user already exists!" });
    }

    const passwordHash = await bcrypt.hash(password, 1);

    const user = await Users.create({ email, username, passwordHash });
    if (user) {
      return res.status(201).json({ isReg: true });
    } else {
      return res.status(400).json({ error: "Validation failed!" });
    }
  } catch (error) {
    return res.status(500).json({ error });
  }
});

app.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Your E-mail or Password is missing!" });
    }
    const user = await Users.findOne({ email });
    if (!user) {
      res.status(400).json({ error: "That E-mail doesn't match any existing account" });
    }
    console.log("User found");
    console.log(user);
    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);
    if (isPasswordMatch) {
      // User is Authenticated
      console.log("User Authenticated");
      const token = signAccessToken(user._id);
      return res.json({ token });
    } else {
      return res.status(404).json({ error: "Your Password wrong!" });
    }
  } catch (error) {
    return res.status(500).json({ exp: error });
  }
});

app.get("/userAuth",requireAuth, async (req,res)=>{
   return res.json({"message": "User verified!"});
})

// Create a post
app.post("/posts", async (req, res) => {
  try {
    const { userMessage } = req.body;
    if (!userMessage) {
      return res.status(400).json({ error: "You must add text before posting!" });
    }
    const post = await Posts.create({userMessage});
    return res.json(post, post._id, Date().toString());
  } catch (error) {
    return res.status(500).json({ exp: toString(error) });
  }
});

// Edit a post
app.put("/posts/:id", async (req, res)=>{
  const id = req.params.id;
  const userMessage = req.body;
  const updatedMessage = await Posts.findByIdAndUpdate(id, userMessage, {new: true});
  res.json(updatedMessage);
});

// Deleting a post
app.delete("/posts/:id", async (req, res)=>{
  const id = req.params.id;
  try{
    const dbResponse = await Posts.findByIdAndDelete(id);
    res.json(dbResponse);
  } catch (error) {
    res.status(500).json(dbResponse);
  }
});

// Get all Posts
app.get("/posts", async (req, res)=>{
  const posts = await Posts.find();
  res.json(posts);
})

app.listen(process.env.PORT,  () => {
  console.log("App is runnning in: ", process.env.PORT);
});