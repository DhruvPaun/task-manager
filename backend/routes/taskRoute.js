import express from 'express';
import { 
  createTask, 
  getTasks, 
  updateTaskStatus,
} from '../controllers/taskController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.use(protect);
router.route('/')
  .get(getTasks).post(admin, createTask); 

router.put("/:id",updateTaskStatus)

export default router;