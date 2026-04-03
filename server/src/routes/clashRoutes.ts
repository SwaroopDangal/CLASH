import { Router } from "express";
import {
  addClashItemsController,
  deleteClashController,
  getClashByIdController,
  getClashController,
  postClashController,
  updateClashController,
} from "../controllers/clashController.js";
import authMiddleware from "../middleware/Authmiddleware.js";

const router = Router();

router.post("/", authMiddleware, postClashController);
router.get("/", authMiddleware, getClashController);
router.get("/:id", getClashByIdController);
router.put("/:id", authMiddleware, updateClashController);
router.delete("/:id", authMiddleware, deleteClashController);
router.post("/items", authMiddleware, addClashItemsController);

export default router;
