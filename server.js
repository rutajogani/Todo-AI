import "dotenv/config";
import express from "express";
import cors from "cors";
import Groq from "groq-sdk";
import { supabase } from "./config/supabase.js";

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.get("/api/test-db", async (req, res) => {
  const { error } = await supabase.from("tasks").select("id").limit(1);

  if (error) {
    console.error("Database error:", error);
    return res.status(500).json({ message: "Database connection failed" });
  }

  res.json({ message: "Supabase connected successfully!" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});