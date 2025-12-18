import express from "express";
import { geminiChat } from "../controllers/geminiCon.js";

const router = express.Router();

// POST /api/gemini/chat
router.post("/chat", geminiChat);

export default router;
