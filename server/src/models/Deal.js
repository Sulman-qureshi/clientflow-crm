"use strict";
const mongoose = require("mongoose");

const STAGES = ["New Lead", "Qualified", "Proposal", "Negotiation", "Closing", "Won", "Lost"];

const dealSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Deal title is required"], trim: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true },
    value: { type: Number, required: true, min: 0 },
    stage: { type: String, enum: STAGES, default: "New Lead" },
    probability: { type: Number, min: 0, max: 100, default: 20 },
    expectedCloseDate: { type: Date },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

dealSchema.index({ owner: 1, stage: 1 });

module.exports = mongoose.model("Deal", dealSchema);
module.exports.STAGES = STAGES;
