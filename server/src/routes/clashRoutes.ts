import { Router } from "express";
import {
  getClashController,
  postClashController,
} from "../controllers/clashController.js";

const router = Router();

router.post("/", postClashController);
router.get("/", getClashController);

export default router;
