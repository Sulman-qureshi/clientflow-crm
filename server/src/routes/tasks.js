"use strict";
const express = require("express");
const Task = require("../models/Task");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// GET /api/tasks?status=pending|done
router.get("/", async (req, res, next) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.status) filter.status = req.query.status;
    const tasks = await Task.find(filter)
      .populate("client", "name company")
      .sort({ status: 1, dueAt: 1 });
    res.json({ tasks, total: tasks.length });
  } catch (error) {
    next(error);
  }
});

// POST /api/tasks
router.post("/", async (req, res, next) => {
  try {
    const { title, description, priority, dueAt, client } = req.body;
    const task = await Task.create({
      title, description, priority, dueAt, client, owner: req.user._id
    });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/tasks/:id/toggle — mark done / pending
router.patch("/:id/toggle", async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    task.status = task.status === "done" ? "pending" : "done";
    await task.save();
    return res.json(task);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json({ message: "Task deleted", id: task._id });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
