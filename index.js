import express from "express";
import main from "./database.js";       
import User from "./modules/user.js";  
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import auth from "./util/auth.js"; 
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());
const SECRET_KEY = process.env.SECRET_KEY;
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 11);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    const token = jwt.sign({ email: newUser.email, name: newUser.name }, SECRET_KEY, { expiresIn: 30 });


    res.cookie("token", token);
    res.status(201).json({ message: "User registered", user: newUser, token });
  } catch (err) {
    res.status(500).json({ message: "Registration error", error: err.message });
  }
});
app.post("/login", auth, (req, res) => {
  try {
    console.log("User authenticated:", req.user);
    res.send("Login successful");
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
});

app.get("/users", auth, async (req, res) => {
  try {
    const users = await User.find({});
    res.json({ users, currentUser: req.user });
  } catch (err) {
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});

main().then(() => {
  app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
});
