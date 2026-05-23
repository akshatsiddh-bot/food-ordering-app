import express from "express";
import { singUp, login } from "../controller/user.controller.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/signup", singUp);

export default router;
