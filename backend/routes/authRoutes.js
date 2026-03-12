import express from "express";
import { loginUser, registerUser, getUsers } from "../controllers/authController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.route("/users").get(protect, admin, getUsers);

export default router;
