const Task = require("../models/Task");

const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      assignedTo
    } = req.body;

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo
    });

    res.status(201).json(task);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getTasks = async (req, res) => {
  try {

    const tasks = await Task.find()
      .populate("project")
      .populate("assignedTo", "name email");

    res.json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateTaskStatus = async (req, res) => {
  try {

    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    task.status = req.body.status;

    const updatedTask = await task.save();

    res.json(updatedTask);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const addComment = async (req, res) => {
  try {

    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    task.comments.push({
      text: req.body.text,
      user: req.user._id
    });

    await task.save();

    res.json(task);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
  addComment
};