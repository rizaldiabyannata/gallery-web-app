import { Router } from "express";
const router = Router();
import imageController from "../controllers/imageController.js";
const {
  getAllImages,
  createImage,
  updateImage,
  deleteImage,
  getImageById,
  deleteAllImages,
} = imageController;
import upload from "../middlewares/multer.js";

// GET: Mendapatkan semua gambar
router.get("/", getAllImages);

// GET: Mendapatkan gambar berdasarkan id
router.get("/:id", getImageById);

// POST: Menambahkan gambar baru
router.post("/", upload, createImage);

// PUT: Mengupdate gambar berdasarkan ID
router.put("/:id", upload, updateImage);

// DELETE: Menghapus gambar berdasarkan ID
router.delete("/:id", deleteImage);

// DELETE: Menghapus semua gambar
router.delete("/", deleteAllImages);

export default router;
