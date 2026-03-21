import { Router } from "express";
import {
  loginUserController,
  registerUserController,
  checkLoginUserController,
} from "../controllers/authController.js";
import { authLimiter } from "../config/rateLimit.js";
const router = Router();

router.post("/register", authLimiter, registerUserController);
router.post("/login", authLimiter, loginUserController);
router.post("/check/credentials", authLimiter, checkLoginUserController);

export default router;
