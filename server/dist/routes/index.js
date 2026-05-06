import { Router } from "express";
import AuthRoutes from "./authRoutes.js";
import verifyRoutes from "./verifyRoutes.js";
import clashRoutes from "./clashRoutes.js";
const router = Router();
router.use("/api/auth", AuthRoutes);
router.use("/", verifyRoutes);
router.use("/api/clash", clashRoutes);
export default router;
