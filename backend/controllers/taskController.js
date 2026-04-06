const Task = require("../models/Task");

const getTasks = async (req, res, next) => {
  try {
    const { search = "", status = "all" } = req.query;
    const query = {
      userId: req.user.id,
    };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (status !== "all") {
      query.status = status;
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (!title) {
      res.status(400);
      throw new Error("Task title is required.");
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : "",
      status: status || "pending",
      dueDate: dueDate || null,
      userId: req.user.id,
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, dueDate } = req.body;

    const task = await Task.findOne({ _id: id, userId: req.user.id });

    if (!task) {
      res.status(404);
      throw new Error("Task not found.");
    }

    task.title = title ? title.trim() : task.title;
    task.description = typeof description === "string" ? description.trim() : task.description;
    task.status = status || task.status;
    task.dueDate = dueDate === "" ? null : dueDate || task.dueDate;

    const updatedTask = await task.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!task) {
      res.status(404);
      throw new Error("Task not found.");
    }

    res.status(200).json({ message: "Task deleted successfully." });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};
