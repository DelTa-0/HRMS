import multer from "multer";

// Files are kept in memory; saveFile() writes file.buffer into /uploads.
const upload = multer({ storage: multer.memoryStorage() });

export default upload;
