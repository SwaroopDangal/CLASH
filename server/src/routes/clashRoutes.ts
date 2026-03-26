import { Router } from "express";
import { postClashController } from "../controllers/clashController.js";

const router = Router();

router.post("/", postClashController);

export default router;
