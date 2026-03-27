import { Router } from "express";
import {
  getClashByIdController,
  getClashController,
  postClashController,
} from "../controllers/clashController.js";

const router = Router();

router.post("/", postClashController);
router.get("/", getClashController);
router.get("/:id", getClashByIdController);

export default router;
