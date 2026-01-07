import express from 'express';
import { registerUser, loginUser, logoutUser } from '../controllers/authController.js';
import User from '../models/User.js'; 
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

router.get('/users', protect, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('name _id role');
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Failed to load users" });
  }
});

export default router;