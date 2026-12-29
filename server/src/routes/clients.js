"use strict";
const express = require("express");
const Client = require("../models/Client");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// GET /api/clients?search=&status=&page=&limit=
router.get("/", async (req, res, next) => {
  try {
    const { search = "", status = "", page = 1, limit = 20 } = req.query;
    const filter = { owner: req.user._id };
    if (status) filter.status = status;
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: regex }, { company: regex }, { email: regex }];
    }
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(parseInt(limit, 10) || 20, 100);
    const [clients, total] = await Promise.all([
      Client.find(filter)
        .sort({ lastContactAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Client.countDocuments(filter)
    ]);
    res.json({ clients, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (error) {
    next(error);
  }
});

// POST /api/clients
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, company, status, dealValue, notes } = req.body;
    const client = await Client.create({
      name, email, phone, company, status, dealValue, notes, owner: req.user._id
    });
    res.status(201).json(client);
  } catch (error) {
    next(error);
  }
});

// GET /api/clients/:id
router.get("/:id", async (req, res, next) => {
  try {
    const client = await Client.findOne({ _id: req.params.id, owner: req.user._id });
    if (!client) return res.status(404).json({ message: "Client not found" });
    return res.json(client);
  } catch (error) {
    return next(error);
  }
});

// PUT /api/clients/:id
router.put("/:id", async (req, res, next) => {
  try {
    const allowed = ["name", "email", "phone", "company", "status", "dealValue", "notes", "lastContactAt"];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!client) return res.status(404).json({ message: "Client not found" });
    return res.json(client);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/clients/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const client = await Client.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!client) return res.status(404).json({ message: "Client not found" });
    return res.json({ message: "Client deleted", id: client._id });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
