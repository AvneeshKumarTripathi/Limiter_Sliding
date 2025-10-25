import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../modules/user.js";
import auth from "../middleware/auth.js";
import dotenv from "dotenv";
import {  redisClient} from "../config/redisClint.js";
import  verifyToken from "../middleware/verifytoken.js";
dotenv.config();
const router = express.Router();
const SECRET_KEY = process.env.SECRET_KEY;



router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 11);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    const token = jwt.sign({ email: newUser.email, name: newUser.name }, SECRET_KEY, { expiresIn: 100 });
    res.cookie("token", token);
    res.status(201).json({ message: "User registered", user: newUser, token });
  } catch (err) {
    res.status(500).json({ message: "Registration error", error: err.message });
  }
});
router.post("/login", auth, verifyToken,(req, res) => {
  try {
  //  console.log("User authenticated:", req.user);
    res.send("Login successful \n"  );
  } catch (err) {
    res.status(401).json({ message: "Invalid  expired token" });
  }
});
router.post("/logout", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(400).json({ message: "No token found" });

    const decoded = jwt.decode(token);
    // 
    let expiresIn = decoded?.exp
      ? decoded.exp - Math.floor(Date.now() / 1000)
      : 3600; // default 1 hour

    if (expiresIn <= 0) expiresIn = 1; // minimum 1 second to avoid Redis error

    // Blacklist the token in Redis
    await redisClient.set(`bl_${token}`, "blacklisted", { EX: expiresIn });

    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Logout failed", error: err.message });
  }
});


export default router;
