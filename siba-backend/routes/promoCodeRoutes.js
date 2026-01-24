import express from 'express';
import {
    createPromoCode,
    getAllPromoCodes,
    deletePromoCode,
    validatePromoCode,
    getActivePromoCodes
} from '../controllers/promoCodeController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Admin Routes (nên thêm middleware check admin role - tạm thời dùng authMiddleware)
router.post('/', authMiddleware, createPromoCode);
router.get('/all', authMiddleware, getAllPromoCodes); // Admin xem tất cả
router.delete('/:id', authMiddleware, deletePromoCode);

// User Routes
router.post('/validate', validatePromoCode);
router.get('/active', getActivePromoCodes); // User xem mã còn hạn

export default router;
