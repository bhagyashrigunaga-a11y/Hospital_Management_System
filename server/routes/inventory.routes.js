import { Router } from "express";
import {
  getInventoryItems,
  getInventoryItemById,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
} from "../controllers/inventory.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getInventoryItems);

router.get("/:id", getInventoryItemById);

router.post(
  "/",
  authorize("Admin", "Doctor"),
  createInventoryItem
);

router.put(
  "/:id",
  authorize("Admin", "Doctor"),
  updateInventoryItem
);

router.delete(
  "/:id",
  authorize("Admin", "Doctor"),
  deleteInventoryItem
);

export default router;