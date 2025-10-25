// redisClient.js
import { createClient } from "redis";
const url_Radis =process.env.REDIS_URL;
const password_Radis =process.env.PASS;
const redis_port = process.env.REDIS_PORT ;
// Create a Redis client
const redisClient = createClient({
  username: "default", // Redis username
  password: password_Radis, // Redis password
  socket: {
    host: url_Radis, // Redis host
    port: redis_port, // Redis port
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
