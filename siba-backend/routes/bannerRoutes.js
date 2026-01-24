import express from "express";
import multer from "multer";
import path from "path";
import {
  getAllBanners,
  getHomeBanners,
  getBannerById,
  createBanner,
  updateBanner,
  deleteBanner,
} from "../controllers/bannerController.js";

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/banners/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

router.get("/", getAllBanners);
router.get("/home", getHomeBanners);
router.get("/:id", getBannerById);
router.post("/", upload.single("imageFile"), createBanner);
router.put("/:id", upload.single("imageFile"), updateBanner);
router.delete("/:id", deleteBanner);

export default router;
