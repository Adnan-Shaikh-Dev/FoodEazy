import express from "express";
import { isAuth, isSeller } from "../middlewares/isAuth.js";
import {
  addMenuItem,
  deleteMenuItem,
  toggleMenuItemAvailability,
} from "../controllers/menuItem.js";

const router = express.Router();

router.post("/new", isAuth, isSeller, addMenuItem);
router.post("/all/:id", isAuth, addMenuItem);
router.delete("/:id", isAuth, isSeller, deleteMenuItem);
router.put("/status/:id", isAuth, isSeller, toggleMenuItemAvailability);

export default router;
