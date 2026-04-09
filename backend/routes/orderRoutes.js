import express from "express";
import { isAuthenticated, isAdmin } from "../middleware/isAuthenticated.js";
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
} from "../controllers/orderController.js";

const router = express.Router();

router.use(isAuthenticated); // all order routes require login

router.get("/admin/all-orders", isAdmin, getAllOrders);
router.post("/create", createOrder);
router.get("/my-orders", getUserOrders);
router.get("/:id", getOrderById);
router.put("/:id/status", isAdmin, updateOrderStatus);

export default router;
