import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";

import Log from "./models/Log.js";
import Alert from "./models/Alert.js";
import Incident from "./models/Incident.js";
import User from "./models/User.js";

import { evaluateLog } from "./utils/detectionEngine.js";
import { shouldGenerateAlert, shouldCreateIncident } from "./utils/riskEngine.js";
import { sendSecurityAlertEmail } from "./services/emailService.js";

const app = express();

app.use(cors());
app.use(express.json());

/* ========================
   Helpers
======================== */

const formatLog = (log) => ({
  id: log._id.toString(),
  type: log.type,
  message: log.message,
  failedAttempts: log.failedAttempts ?? 0,
  unknownIP: log.unknownIP ?? false,
  risk: log.risk || "Low",
  matchedRule: log.matchedRule,
  timestamp: log.createdAt
});

const formatAlert = (a) => ({
  id: a._id.toString(),
  logId: a.logId?.toString(),
  risk: a.risk,
  message: a.message,
  createdAt: a.createdAt
});

const formatIncident = (i) => ({
  id: i._id.toString(),
  logId: i.logId?.toString(),
  risk: i.risk,
  status: i.status,
  createdAt: i.createdAt
});

/* ========================
   Routes
======================== */

// Health
app.get("/", (req, res) => {
  res.json({ message: "Sentinel Lite API running" });
});

/* ===== AUTH (FIXED) ===== */

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ error: "Email and password required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(409).json({ error: "User already exists" });

    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: "User registered",
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ===== LOG PIPELINE ⭐ ===== */

app.get("/api/logs", async (req, res) => {
  try {
    const logs = await Log.find().sort({ createdAt: -1 }).lean();
    res.json(logs.map(formatLog));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/logs", async (req, res) => {
  try {
    const raw = req.body;

    const { risk, rule } = evaluateLog(raw);

    const log = await Log.create({
      type: raw.type,
      message: raw.message,
      failedAttempts: raw.failedAttempts ?? 0,
      unknownIP: raw.unknownIP ?? false,
      risk,
      matchedRule: rule
    });

    // Alert + Email
    if (shouldGenerateAlert(risk)) {
      await Alert.create({
        logId: log._id,
        risk,
        message: `${risk} risk detected`
      });

      await sendSecurityAlertEmail({
        email: "pprawin48@gmail.com",
        risk,
        message: `${risk} risk detected in Sentinel Lite`
      });
    }

    // Incident
    if (shouldCreateIncident(risk)) {
      await Incident.create({
        logId: log._id,
        risk,
        status: "Open"
      });
    }

    res.status(201).json(formatLog(log));
  } catch (err) {
    console.error("Pipeline error:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ===== ALERTS ===== */

app.get("/api/alerts", async (req, res) => {
  const alerts = await Alert.find().sort({ createdAt: -1 }).lean();
  res.json(alerts.map(formatAlert));
});

/* ===== INCIDENTS ===== */

app.get("/api/incidents", async (req, res) => {
  const incidents = await Incident.find().sort({ createdAt: -1 }).lean();
  res.json(incidents.map(formatIncident));
});

app.put("/api/incidents/:id", async (req, res) => {
  const incident = await Incident.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true }
  );

  if (!incident) return res.status(404).json({ error: "Incident not found" });

  res.json(formatIncident(incident));
});

/* ===== START ===== */

const PORT = process.env.PORT || 6000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});