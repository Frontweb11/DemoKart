import express from "express";
import {
  allUsers,
  forgotPassword,
  getUserById,
  login,
  logout,
  register,
  reVerify,
  verify,
  verifyOtp,
  updateUser,
} from "../controllers/userController.js";
import { isAdmin, isAuthenticated } from "../middleware/isAuthenticated.js";

const router = express.Router();

router.post("/register", register);
router.get("/verify", verify);
router.post("/reverify", reVerify);
router.post("/login", login);
router.post("/logout", isAuthenticated, logout);
router.post("/forgot-password", isAuthenticated, forgotPassword);
router.post("/verify-otp/:email", verifyOtp);
router.post("/change-password/:email", forgotPassword);
router.get("/all-users", isAuthenticated, isAdmin, allUsers);
router.get("/get-user/:userId", getUserById);
router.put("/update/:Id", isAuthenticated, updateUser);
export default router;
