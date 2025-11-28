import express from "express";
import { MotorcycleController } from "../controllers/motorcycleController.js";
const router = express.Router();

router.get("/", MotorcycleController.getAll);
router.post("/", MotorcycleController.create);
export default router;