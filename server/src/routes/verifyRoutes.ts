import express from "express";
import { verifyEmailController, verifyEmailErrorController } from "../controllers/verifyController.js";
const router = express.Router();

router.get("/verify-email", verifyEmailController);

router.get("/verify-email-error", verifyEmailErrorController);

export default router;
