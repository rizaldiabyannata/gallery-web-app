import Image from "../models/imageModel.js";
import { exiftool } from "exiftool-vendored";
import { existsSync } from "fs";
import { deleteFile } from "../utils/fileUtils.js";
import AppError from "../utils/AppError.js";

class ImageService {
  async getAllImages() {
    return await Image.find();
  }

  async getImageById(id) {
    const image = await Image.findById(id);
    if (!image) {
      throw new AppError("Image not found", 404);
    }
    return image;
  }

  async createImage(title, author, file) {
    const imagePath = file ? file.path : null;

    if (!title || !author) {
      if (file && existsSync(imagePath)) {
        deleteFile(imagePath);
      }
      throw new AppError("Title and Author are required", 400);
    }

    let metadata = {};
    if (imagePath) {
      try {
        const exifData = await exiftool.read(imagePath);
        metadata = {
          iso: exifData.ISO || null,
          shutterSpeed: exifData.ShutterSpeed || null,
          aperture: exifData.FNumber || null,
          cameraModel: exifData.Model || null,
          focalLength: exifData.FocalLength || null,
          dimensi: exifData.ImageWidth
            ? `${exifData.ImageWidth}x${exifData.ImageHeight}`
            : null,
          created: exifData.CreateDate || null,
        };
      } catch (error) {
        deleteFile(imagePath);
        throw new AppError("Failed to read image metadata", 500);
      }
    }

    const newImage = await Image.create({
      title,
      image: imagePath,
      author,
      metadata,
    });

    return newImage;
  }

  async updateImage(id, title, author, file) {
    if (!title || !author) {
      if (file && existsSync(file.path)) {
        deleteFile(file.path);
      }
      throw new AppError("Title and Author are required for updating", 400);
    }

    const imageToUpdate = await Image.findById(id);
    if (!imageToUpdate) {
      if (file && existsSync(file.path)) {
        deleteFile(file.path);
      }
      throw new AppError("Image not found", 404);
    }

    const updatedFields = { title, author };

    if (file) {
      if (imageToUpdate.image && existsSync(imageToUpdate.image)) {
        deleteFile(imageToUpdate.image);
      }

      updatedFields.image = file.path;

      try {
        const exifData = await exiftool.read(file.path);
        updatedFields.metadata = {
          iso: exifData.ISO || null,
          shutterSpeed: exifData.ShutterSpeed || null,
          aperture: exifData.FNumber || null,
          cameraModel: exifData.Model || null,
          focalLength: exifData.FocalLength || null,
          dimensi: exifData.ImageWidth
            ? `${exifData.ImageWidth}x${exifData.ImageHeight}`
            : null,
          created: exifData.CreateDate || null,
        };
      } catch (error) {
        deleteFile(file.path);
        throw new AppError("Failed to read image metadata", 500);
      }
    }

    return await Image.findByIdAndUpdate(id, updatedFields, {
      new: true,
    });
  }

  async deleteImage(id) {
    const imageToDelete = await Image.findById(id);
    if (!imageToDelete) {
      throw new AppError("Image not found", 404);
    }

    if (imageToDelete.image && existsSync(imageToDelete.image)) {
      deleteFile(imageToDelete.image);
    }

    await Image.findByIdAndDelete(id);
  }

  async deleteAllImages() {
    const images = await Image.find();

    if (images.length === 0) {
      throw new AppError("No images found to delete", 404);
    }

    images.forEach((image) => {
      if (image.image && existsSync(image.image)) {
        deleteFile(image.image);
      }
    });

    await Image.deleteMany();
  }
}

export default new ImageService();
