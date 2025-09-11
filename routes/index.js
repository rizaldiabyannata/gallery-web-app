import { Router } from "express";
const router = Router();
import imageRoutes from "./imageRoutes.js";

router.use("/image", imageRoutes);
// Rute GET
router.get("/", (req, res) => {
  res.json({ message: "Welcome to the Example API" });
});

// Rute POST
router.post("/", (req, res) => {
  const { name } = req.body;
  res.json({ message: `Hello, ${name}!` });
});

export default router;
