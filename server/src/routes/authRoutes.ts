import { Router } from "express";
import {
  loginUserController,
  registerUserController,
  checkLoginUserController,
  forgotPasswordController,
  resetPasswordController,
} from "../controllers/authController.js";
import { authLimiter } from "../config/rateLimit.js";
const router = Router();

router.post("/register", authLimiter, registerUserController);
router.post("/login", authLimiter, loginUserController);
router.post("/check/credentials", authLimiter, checkLoginUserController);
router.post("/forgot-password", authLimiter, forgotPasswordController);
router.post("/reset-password", authLimiter, resetPasswordController);

export default router;
