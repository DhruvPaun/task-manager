import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRoutes from './routes/authRoute.js';
import taskRoutes from './routes/taskRoute.js';
dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.CLIENT_URL, 
  credentials: true              
}));
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("db Connection Successfull"))
  .catch(err => console.error("db connection failed", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started successfully`);
});