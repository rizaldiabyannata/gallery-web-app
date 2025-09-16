import imageService from "../services/imageService.js";
import catchAsync from "../utils/catchAsync.js";

const getAllImages = catchAsync(async (req, res, next) => {
  const images = await imageService.getAllImages();
  res.status(200).json(images);
});

const getImageById = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const image = await imageService.getImageById(id);
  res.status(200).json(image);
});

const createImage = catchAsync(async (req, res, next) => {
  const { title, author } = req.body;
  const image = req.file;
  const newImage = await imageService.createImage(title, author, image);
  res.status(201).json(newImage);
});

const updateImage = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { title, author } = req.body;
  const image = req.file;
  const updatedImage = await imageService.updateImage(
    id,
    title,
    author,
    image
  );
  res.status(200).json(updatedImage);
});

const deleteImage = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  await imageService.deleteImage(id);
  res.status(200).json({ message: "Image deleted successfully" });
});

const deleteAllImages = catchAsync(async (req, res, next) => {
  await imageService.deleteAllImages();
  res.status(200).json({ message: "All images deleted successfully" });
});

export default {
  getAllImages,
  getImageById,
  createImage,
  updateImage,
  deleteImage,
  deleteAllImages,
};
