// redisClient.js
import { createClient } from "redis";

// Create a Redis client
const redisClient = createClient({
  username: "default", // Redis username
  password: "NoQFF0EjiN3SgqHucAtckHAs4mRlSlkm", // Redis password
  socket: {
    host: "redis-19722.c8.us-east-1-2.ec2.redns.redis-cloud.com", // Redis host
    port: 19722, // Redis port
  },
});

// Function to connect to Redis
const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("✅ Redis connected successfully");
  } catch (err) {
    console.error("Redis connection error:", err);
  }
};

// Export the client and the connect function
export { redisClient, connectRedis };
