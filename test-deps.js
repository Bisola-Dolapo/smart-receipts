import express from "express";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

// Load environment variables
dotenv.config();

console.log("✅ dotenv loaded");

// Test Express
try {
  const app = express();
  console.log("✅ Express imported successfully");
} catch (err) {
  console.error("❌ Express failed:", err);
}

// Test Supabase
try {
  const supabaseUrl = process.env.SUPABASE_URL || "not-set";
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || "not-set";

  if (supabaseUrl === "not-set" || supabaseAnonKey === "not-set") {
    console.warn("⚠️ Supabase keys are not set in .env");
  } else {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    console.log("✅ Supabase client created successfully");
  }
} catch (err) {
  console.error("❌ Supabase failed:", err);
}
