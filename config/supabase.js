import express from "express";
import cors from "cors";
import { supabase } from "./config/supabase.js";
import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase credentials are missing!");
}

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

console.log("Supabase client is ready!");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/test-db", async (req, res) => {
    const { data, error } = await supabase
        .from("tasks")
        .select("id")
        .limit(1);

    if (error) {
        console.error("Database error:", error);
        return res.status(500).json({
            message: "Database connection failed"
        });
    }

    res.json({
        message: "Supabase connected successfully!"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});