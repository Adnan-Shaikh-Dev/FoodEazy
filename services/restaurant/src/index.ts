import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import restaurantRoutes from "./routes/restaurant.js";
dotenv.config();
const app = express();

app.use("/api/restaurant", restaurantRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Restaurant Service running on port ${PORT}`);
  connectDB();
});
