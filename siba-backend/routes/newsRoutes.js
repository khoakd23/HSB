import express from "express";
import fs from "fs";
import path from "path";
import multer from "multer";
import {
  getAllNews,
  getNewsById,
  createNews,
  deleteNews,
} from "../controllers/newsController.js";

const router = express.Router();

// Multer setup to save uploads to public/uploads/news
const uploadDir = path.join(process.cwd(), "public", "uploads", "news");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({ storage });

router.get("/", getAllNews);
router.get("/:id", getNewsById);
// Accept multipart/form-data with single image file
router.post("/", upload.single("image"), createNews);
router.delete("/:id", deleteNews);

export default router;
