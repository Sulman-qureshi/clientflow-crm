"use strict";
const express = require("express");
const Deal = require("../models/Deal");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// GET /api/deals?stage=
router.get("/", async (req, res, next) => {
  try {
    const filter = { owner: req.user._id };
    if (req.query.stage) filter.stage = req.query.stage;
    const deals = await Deal.find(filter)
      .populate("client", "name company")
      .sort({ expectedCloseDate: 1 });
    res.json({ deals, total: deals.length });
  } catch (error) {
    next(error);
  }
});

// GET /api/deals/pipeline — deal count and value grouped by stage
router.get("/pipeline", async (req, res, next) => {
  try {
    const rows = await Deal.aggregate([
      { $match: { owner: req.user._id, stage: { $nin: ["Won", "Lost"] } } },
      { $group: { _id: "$stage", deals: { $sum: 1 }, value: { $sum: "$value" } } }
    ]);
    const order = ["New Lead", "Qualified", "Proposal", "Negotiation", "Closing"];
    const pipeline = order.map((stage) => {
      const row = rows.find((r) => r._id === stage);
      return { stage, deals: row ? row.deals : 0, value: row ? row.value : 0 };
    });
    res.json({ pipeline });
  } catch (error) {
    next(error);
  }
});

// POST /api/deals
router.post("/", async (req, res, next) => {
  try {
    const { title, client, value, stage, probability, expectedCloseDate } = req.body;
    const deal = await Deal.create({
      title, client, value, stage, probability, expectedCloseDate, owner: req.user._id
    });
    res.status(201).json(deal);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/deals/:id/stage — drag-and-drop pipeline updates
router.patch("/:id/stage", async (req, res, next) => {
  try {
    const deal = await Deal.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { stage: req.body.stage },
      { new: true, runValidators: true }
    );
    if (!deal) return res.status(404).json({ message: "Deal not found" });
    return res.json(deal);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/deals/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const deal = await Deal.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!deal) return res.status(404).json({ message: "Deal not found" });
    return res.json({ message: "Deal deleted", id: deal._id });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
