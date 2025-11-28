import { BrandModel } from "../models/brandModel.js";

export const BrandController = {
  async getAll(req, res) {
    try {
      const data = await BrandModel.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async create(req, res) {
    try {
      const data = await BrandModel.create(req.body);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  // --- TAMBAHAN KODE DI BAWAH INI ---
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await BrandModel.remove(id);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};