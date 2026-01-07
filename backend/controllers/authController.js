import User from "../models/User.js";
import jwt from "jsonwebtoken"
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists)
    return res.status(400).json({ message: "User already exists" });

  const user = await User.create({ name, email, password, role });

  if (user) {
    const token = jwt.sign({userID:user._id}, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.comparePassword(password))) {
    const token = jwt.sign({userID:user._id}, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
};

export const logoutUser = (req, res) => {
  res.clearCookie("token")
  res.status(200).json({ message: "Logged out successfully" });
};
