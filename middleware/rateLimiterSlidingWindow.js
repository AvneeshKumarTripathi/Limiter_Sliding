import {  redisClient } from "../config/redisClint.js";
const WINDOW_SIZE = 60;
const MAX_WINDOW = 10;
import crypto from "crypto";
const rateLimiter    = async (req, res, next) => {
   try{
    const key = req.ip;
    const currentTime = Math.floor(Date.now() / 1000);
    const windowStart = currentTime - WINDOW_SIZE;

    // Remove timestamps outside the sliding window
    await redisClient.zRemRangeByScore(key, 0, windowStart);

    // Add the current request timestamp
  //  await redisClient.zAdd(key, currentTime, currentTime);

    // Get the number of requests in the current window
    const requests = await redisClient.zCard(key);

    if (requests > MAX_WINDOW) {
      throw new Error("Too many requests. Please try again later.");
    }
    const v1 = (currentTime + crypto.randomBytes(4).toString("hex")).toString();
    await redisClient.zAdd(key,[{score: currentTime, value: v1}]);
    await redisClient.expire(key, WINDOW_SIZE);
    next();
   } catch (err) {
     console.error("Rate limiter error:", err.message);
     res.status(500).json({ message: "Internal server error" });
   }
};
 

export default rateLimiter;
