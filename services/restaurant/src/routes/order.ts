import express from "express";
import { CreateOrder, fetchOrderForPayment } from "../controllers/order.js";
import { isAuth } from "../middlewares/isAuth.js";

const router = express.Router();

router.post("/new", isAuth, CreateOrder);
router.get("/payment/:id", fetchOrderForPayment);

export default router;
