"use strict";
const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Client name is required"], trim: true },
    email: { type: String, required: [true, "Client email is required"], lowercase: true, trim: true },
    phone: { type: String, trim: true },
    company: { type: String, required: [true, "Company is required"], trim: true },
    status: { type: String, enum: ["Lead", "Active", "At Risk", "Inactive"], default: "Lead" },
    dealValue: { type: Number, default: 0, min: 0 },
    lastContactAt: { type: Date, default: Date.now },
    notes: { type: String, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

clientSchema.index({ owner: 1, status: 1 });
clientSchema.index({ name: "text", company: "text", email: "text" });

module.exports = mongoose.model("Client", clientSchema);
