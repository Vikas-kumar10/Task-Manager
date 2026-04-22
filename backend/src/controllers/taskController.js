const Task = require("../models/Task");


const createTask = async (req, res, next) => {
  try {
    // Create task with title and logged-in user ID
    const task = await Task.create({
      title: req.body.title,
      user: req.user.id
    });

    // Send created task as response
    res.status(201).json(task);
  } catch (err) {
    next(err); // Pass error to global handler
  }
};


const getTasks = async (req, res, next) => {
  try {
    // Fetch tasks only for logged-in user
    const tasks = await Task.find({ user: req.user.id });

    res.json(tasks);
  } catch (err) {
    next(err);
  }
};


const updateTask = async (req, res, next) => {
  try {
    // Find task by ID and update with new data
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // If task not found
    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    next(err);
  }
};


const deleteTask = async (req, res, next) => {
  try {
    // Delete task by ID
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json({ msg: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
};



//2 
// ";.,n  Export all functions using module.exports
module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};