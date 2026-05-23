import {
  addFood,
  listFood,
  removeFood,
} from "../controller/food.controller.js";
import authMiddleware from "../middleware/auth.js";
import storage from "../middleware/multer.js";
import express from "express";
import multer from "multer";

const router = express.Router();

const upload = multer({ storage: storage });
router.post("/add", upload.single("image"), addFood);
router.get("/list", listFood);
router.delete("/remove", removeFood);

export default router;
