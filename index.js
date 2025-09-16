import express, { json, urlencoded } from "express";
import cors from "cors";
import multer from "multer";
import { config } from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/index.js";

// Konfigurasi dotenv
config();

// Koneksi ke database
connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    headers: ["Content-Type", "Authorization"],
    maxAge: 3600, // 1 hour
  })
);
app.use(json());
app.use(urlencoded({ extended: true }));

// Konfigurasi multer untuk upload file
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), (req, res) => {
  res
    .status(200)
    .json({ message: "File uploaded successfully", file: req.file });
});

// Rute contoh
app.use("/api", router);

// Error handling middleware
import errorHandler from "./middlewares/errorHandler.js";
app.use(errorHandler);

// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
