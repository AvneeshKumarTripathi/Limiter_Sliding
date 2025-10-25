import jwt from "jsonwebtoken";
import {  redisClient } from "../config/redisClint.js";
import dotenv from "dotenv";
dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

/**
 * Middleware to verify JWT and check Redis blacklist
 */
const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies.token

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    // Check if token is blacklisted in Redis
    const isBlacklisted = await redisClient.get(`bl_${token}`);
    if (isBlacklisted) {
      return res.status(401).json({ message: "Unauthorized: Token has been logged out" });
    }

    // Verify JWT
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // attach decoded payload to request
    next();
  } catch (err) {
    console.error("Token verification error:", err.message);
    res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

export default verifyToken;
