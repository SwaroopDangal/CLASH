import { Router } from "express";
import AuthRoutes from "./authRoutes.js";
import verifyRoutes from "./verifyRoutes.js";
import clashRoutes from "./clashRoutes.js";
import authMiddleware from "../middleware/Authmiddleware.js";

const router = Router();

router.use("/api/auth", AuthRoutes);
router.use("/", verifyRoutes);
router.use("/api/clash", authMiddleware, clashRoutes);

export default router;
