import express from "express";
import dotenv from "dotenv";
import brandRoutes from "./routes/brandRoutes.js";
import motorcycleRoutes from "./routes/motorcycleRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/brands", brandRoutes);
app.use("/api/motorcycles", motorcycleRoutes);
app.use("/api/reviews", reviewRoutes);

app.listen(port, () => {
  console.log(`Server motor berjalan di port ${port}`);
});