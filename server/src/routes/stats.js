"use strict";
const express = require("express");
const Client = require("../models/Client");
const Deal = require("../models/Deal");
const Task = require("../models/Task");
const { protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect);

// GET /api/stats/overview — KPI cards for the dashboard
router.get("/overview", async (req, res, next) => {
  try {
    const owner = req.user._id;
    const [activeClients, totalClients, openDeals, wonDeals, pendingTasks] = await Promise.all([
      Client.countDocuments({ owner, status: "Active" }),
      Client.countDocuments({ owner }),
      Deal.aggregate([
        { $match: { owner, stage: { $nin: ["Won", "Lost"] } } },
        { $group: { _id: null, count: { $sum: 1 }, value: { $sum: "$value" } } }
      ]),
      Deal.aggregate([
        { $match: { owner, stage: "Won" } },
        { $group: { _id: null, count: { $sum: 1 }, revenue: { $sum: "$value" } } }
      ]),
      Task.countDocuments({ owner, status: "pending" })
    ]);

    const open = openDeals[0] || { count: 0, value: 0 };
    const won = wonDeals[0] || { count: 0, revenue: 0 };
    const closedCount = won.count + open.count;

    res.json({
      totalRevenue: won.revenue,
      activeClients,
      totalClients,
      openDeals: open.count,
      pipelineValue: open.value,
      conversionRate: closedCount ? Math.round((won.count / closedCount) * 1000) / 10 : 0,
      pendingTasks
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/stats/revenue?months=12 — monthly won-deal revenue for the chart
router.get("/revenue", async (req, res, next) => {
  try {
    const months = Math.min(parseInt(req.query.months, 10) || 12, 24);
    const since = new Date();
    since.setMonth(since.getMonth() - (months - 1));
    since.setDate(1);
    since.setHours(0, 0, 0, 0);

    const rows = await Deal.aggregate([
      { $match: { owner: req.user._id, stage: "Won", updatedAt: { $gte: since } } },
      {
        $group: {
          _id: { year: { $year: "$updatedAt" }, month: { $month: "$updatedAt" } },
          revenue: { $sum: "$value" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const series = [];
    for (let i = 0; i < months; i += 1) {
      const d = new Date(since.getFullYear(), since.getMonth() + i, 1);
      const row = rows.find((r) => r._id.year === d.getFullYear() && r._id.month === d.getMonth() + 1);
      series.push({ label: monthNames[d.getMonth()], revenue: row ? row.revenue : 0 });
    }
    res.json({ months, series });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
