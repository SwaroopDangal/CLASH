import { Router } from "express";
import {
  deleteClashController,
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
router.delete("/:id", deleteClashController);

export default router;
