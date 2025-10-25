import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const auth = (req, res, next) => {

 console.log("Secret Key in auth middleware:", SECRET_KEY);
 console.log("Token in auth middleware:", req.cookies.token); 
 console.log("Cookies in auth middleware:", req.cookies.decoded);
  try {

    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Access denied. Token missing." });
   const decoded = jwt.verify(token, SECRET_KEY);
   req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid auth expired token." });
  }
};

export default auth;