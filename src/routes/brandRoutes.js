import express from "express";
import { BrandController } from "../controllers/brandController.js";
const router = express.Router();

router.get("/", BrandController.getAll);
router.post("/", BrandController.create);
router.delete("/:id", BrandController.remove);

export default router;