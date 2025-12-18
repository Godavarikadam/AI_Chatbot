import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  addMessage,
  getMessages,
} from "../controllers/messageCon.js";

const router = express.Router();

router.post("/", protect, addMessage);
router.get("/:chatId", protect, getMessages);

export default router;
