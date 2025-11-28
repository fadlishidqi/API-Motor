import { MotorcycleModel } from "../models/motorcycleModel.js";

export const MotorcycleController = {
  async getAll(req, res) {
    try {
      const data = await MotorcycleModel.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async create(req, res) {
    try {
      const data = await MotorcycleModel.create(req.body);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};