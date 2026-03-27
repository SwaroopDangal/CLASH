import { Router } from "express";
import {
  getClashByIdController,
  getClashController,
  postClashController,
  updateClashController,
} from "../controllers/clashController.js";

const router = Router();

router.post("/", postClashController);
router.get("/", getClashController);
router.get("/:id", getClashByIdController);
router.put("/:id", updateClashController);

export default router;
