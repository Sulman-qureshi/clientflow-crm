"use strict";
/* Seeds sample data so the dashboard looks alive on first run.
   Usage: npm run seed   (creates a test user demo@clientflow.app / demo1234) */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Client = require("./models/Client");
const Deal = require("./models/Deal");
const Task = require("./models/Task");

const DEMO_CLIENTS = [
  { name: "Ayesha Khan", email: "ayesha@khantextiles.pk", company: "Khan Textiles", status: "Active", dealValue: 18400 },
  { name: "Bilal Ahmed", email: "bilal@techsol.io", company: "TechSol", status: "Active", dealValue: 12750 },
  { name: "Sara Malik", email: "sara@brightmedia.co", company: "Bright Media", status: "Lead", dealValue: 8200 },
  { name: "Omar Farooq", email: "omar@farooqlogistics.com", company: "Farooq Logistics", status: "Active", dealValue: 24100 },
  { name: "Hina Shahid", email: "hina@shahidfoods.pk", company: "Shahid Foods", status: "At Risk", dealValue: 6900 },
  { name: "Daniel Reed", email: "daniel@reedconsulting.com", company: "Reed Consulting", status: "Lead", dealValue: 15300 }
];

async function seed() {
  await connectDB();
  await Promise.all([User.deleteMany({}), Client.deleteMany({}), Deal.deleteMany({}), Task.deleteMany({})]);

  const user = await User.create({
    name: "Demo Manager",
    email: "demo@clientflow.app",
    password: "demo1234",
    role: "manager"
  });

  const clients = await Client.insertMany(
    DEMO_CLIENTS.map((c) => ({ ...c, owner: user._id }))
  );

  const stages = ["New Lead", "Qualified", "Proposal", "Negotiation", "Closing", "Won"];
  await Deal.insertMany(
    clients.map((client, i) => ({
      title: `${client.company} — annual plan`,
      client: client._id,
      value: client.dealValue,
      stage: stages[i % stages.length],
      probability: 20 + i * 12,
      owner: user._id
    }))
  );

  await Task.insertMany([
    { title: "Call Ayesha Khan about renewal", priority: "high", client: clients[0]._id, owner: user._id },
    { title: "Send proposal to Reed Consulting", priority: "high", client: clients[5]._id, owner: user._id },
    { title: "Follow up with Hina Shahid (at risk)", priority: "med", client: clients[4]._id, owner: user._id }
  ]);

  console.log("Sample data seeded. Login: demo@clientflow.app / demo1234");
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
