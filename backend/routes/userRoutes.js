import express from "express";
import { getAllUsers } from "../controllers/userCon.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, getAllUsers); // admin-only route

export default router;
