import jwt from "jsonwebtoken";
const SECRET_KEY = "Avanish@123";

const auth = (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Access denied. Token missing." });

    const decoded = jwt.verify(token, SECRET_KEY);
    
    req.user = decoded; // Attach user info from token
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token." });
  }
};

export default auth;
