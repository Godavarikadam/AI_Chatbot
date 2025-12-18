// import express from "express";
// import { registerUser, loginUser } from "../controllers/authCon.js";

// const router = express.Router();

// router.post("/register", registerUser);
// router.post("/login", loginUser);

// export default router;

import express from "express";
import { registerUser, loginUser, getMe } from "../controllers/authCon.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe); // ✅ ADD THIS

export default router;
