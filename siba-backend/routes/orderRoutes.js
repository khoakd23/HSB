import express from 'express';
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  updatePaymentStatus,
  deleteOrder,
  getMyOrders
} from '../controllers/orderController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// MUST be before /:id to avoid conflict
router.get('/my-orders', authMiddleware, getMyOrders);
router.get('/', getAllOrders);
router.get('/:id', getOrderById);
// Cho phép tạo đơn hàng mà không cần login (Guest Checkout)
// Controller sẽ tự kiểm tra token nếu có để link customer
router.post('/', createOrder);
router.put('/:id/status', authMiddleware, updateOrderStatus);
router.put('/:id/payment', authMiddleware, updatePaymentStatus);
router.delete('/:id', authMiddleware, deleteOrder);

export default router;
