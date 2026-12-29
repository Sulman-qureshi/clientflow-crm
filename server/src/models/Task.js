"use strict";
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Task title is required"], trim: true },
    description: { type: String, trim: true },
    priority: { type: String, enum: ["low", "med", "high"], default: "med" },
    status: { type: String, enum: ["pending", "done"], default: "pending" },
    dueAt: { type: Date },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

taskSchema.index({ owner: 1, status: 1, dueAt: 1 });

module.exports = mongoose.model("Task", taskSchema);
