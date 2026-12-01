import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});