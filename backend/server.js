import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import foodRoutes from "./routes/food.route.js";
import userRoutes from "./routes/user.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

//api's endpoints
app.use("/api/food", foodRoutes);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRoutes);

connectDB();
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
