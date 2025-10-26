import express from "express";
import main from "./database.js";       
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import authRoutes from "./routes/authRouts.js";
 import { connectRedis } from "./config/redisClint.js"; 
import rateLimiter from "./middleware/rateLimiter.js";
import rateLimiterSlidingWindow from "./middleware/rateLimiterSlidingWindow.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

//app.use(rateLimiter);
app.use(rateLimiterSlidingWindow);
app.use("/auth", authRoutes);


// app.get("/users", auth, async (req, res) => {
//   try {
//     const users = await User.find({});
//     res.json({ users, currentUser: req.user });
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching users", error: err.message });
//   }
// });
const initialiseServer = async () => {
  try {
    await main();
     await connectRedis();
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  } catch (err) {
    console.error("Error initializing server:", err);
  }
};
initialiseServer();

