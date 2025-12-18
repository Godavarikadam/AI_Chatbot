import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";
// import { ollamaChat } from "../controllers/ollamaCon.js";

// import { geminiChat } from "../controllers/geminiCon.js";


import {
  createChat,
  getUserChats,
  adminGetAllChats,
  adminGetChatsByUser,
  renameChat,
  deleteChat,
} from "../controllers/chatCon.js";

const router = express.Router();

// Create a new chat (any logged-in user)
router.post("/", protect, createChat);

// Get chats for logged-in user
router.get("/", protect, getUserChats);

// Admin: get all chats
router.get("/admin", protect, adminOnly, adminGetAllChats);

// Admin: get chats for a specific user
router.get("/user/:userId", protect, adminOnly, adminGetChatsByUser);

// Rename chat
router.put("/:chatId", protect, renameChat);

// Delete chat
router.delete("/:chatId", protect, deleteChat);

// router.post("/ollama", protect, ollamaChat);
// router.post("/gemini", protect, geminiChat);





export default router;
