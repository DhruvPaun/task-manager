import Task from '../models/Task.js';

export const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo } = req.body;
    if (!req.user) return res.status(401).json({ message: "Not authenticated" });

    const task = await Task.create({
      title,
      description,
      assignedTo,
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: "Error creating task" });
  }
};

export const getTasks = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authenticated" });

    let tasks;
    if (req.user.role === 'admin') {
      tasks = await Task.find({}).populate('assignedTo', 'name email');
    } else {
      tasks = await Task.find({ assignedTo: req.user._id });
    }
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server Error: Could not fetch tasks" });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authenticated" });

    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const isOwner = task.assignedTo.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    task.status = req.body.status || task.status;
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: "Error updating status" });
  }
};