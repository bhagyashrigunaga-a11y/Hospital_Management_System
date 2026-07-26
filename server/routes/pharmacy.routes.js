import { Router } from "express";
import {
  getMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
} from "../controllers/pharmacy.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getMedicines);

router.get("/:id", getMedicineById);

router.post(
  "/",
  authorize("Admin", "Doctor"),
  createMedicine
);

router.put(
  "/:id",
  authorize("Admin", "Doctor"),
  updateMedicine
);

router.delete(
  "/:id",
  authorize("Admin", "Doctor"),
  deleteMedicine
);

export default router;