// server.js (ESM version)

import express from "express";
import bodyParser from "body-parser";
import multer from "multer";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

// Load .env variables
dotenv.config();

// ✅ Get Supabase keys from .env
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

// Safety check
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("❌ Missing Supabase credentials in .env file");
  process.exit(1);
}

// Initialize Supabase client
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
const upload = multer({ dest: "uploads/" });

// Routes
app.get("/", (req, res) => {
  res.send("🚀 Smart Receipts Server is running!");
});

// Example route to test Supabase connection
app.get("/test-supabase", async (req, res) => {
  try {
    const { data, error } = await supabase.from("receipts").select("*").limit(1);
    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
