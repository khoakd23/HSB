import express from 'express';
import { registerCustomer, loginCustomer, getCustomerProfile } from '../controllers/customerController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerCustomer);
router.post('/login', loginCustomer);
router.get('/profile', authMiddleware, getCustomerProfile);

export default router;
