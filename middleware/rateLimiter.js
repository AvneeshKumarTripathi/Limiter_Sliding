import {  redisClient } from "../config/redisClint.js";

const rateLimiter    = async (req, res, next) => {
   try{
    const ip = req.ip;
    console.log("IP Address:", ip);
    const requests = await redisClient.incr(ip);
    if (requests === 1) {
      await redisClient.expire(ip, 60); // Set TTL of 60 seconds
    }
    if (requests > 10) {
      return res.status(429).json({ message: "Too many requests. Please try again later." });
    }
    next();
   } catch (err) {
     console.error("Rate limiter error:", err.message);
     res.status(500).json({ message: "Internal server error" });
   }
};
 

export default rateLimiter;
