import { unlink } from "fs";

// Fungsi untuk menghapus file dengan aman
export const deleteFile = (filePath) => {
  unlink(filePath, (err) => {
    if (err) {
      console.error(`Error deleting file: ${filePath}`, err);
    }
  });
};
