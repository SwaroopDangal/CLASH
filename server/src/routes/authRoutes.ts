import { Router } from "express";
import {
  loginUserController,
  registerUserController,
  checkLoginUserController
} from "../controllers/authController.js";
const router = Router();

router.post("/register", registerUserController);
router.post("/login", loginUserController);
router.post("/check/credentials", checkLoginUserController);

export default router;
