import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.models.js";

dotenv.config();

export const verifyToken = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      req.user = decoded;
      next();
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const isAdmin = async (req, res, next) => {
  try {
    const { id } = req.user;
    const userData = await User.getUserById(id);
    if (userData.role !== "admin") {
      return res.status(403).json({ message: "Forbidden sir bhalk" });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
