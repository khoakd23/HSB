import express from "express";
import multer from "multer";
import path from "path";
import {
  getAllMenus,
  getMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
} from "../controllers/menuController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// Configure multer for menu image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/menus/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

router.get("/", getAllMenus);
router.get("/:id", getMenuById);
router.post("/", authMiddleware, upload.single("image"), createMenu);
router.put("/:id", authMiddleware, updateMenu);
router.delete("/:id", authMiddleware, deleteMenu);

export default router;
