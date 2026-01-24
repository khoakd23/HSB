import express from 'express';
import { register, login, getAllAdmins, deleteAdmin } from '../controllers/adminController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/', authMiddleware, getAllAdmins);
router.delete('/:id', authMiddleware, deleteAdmin);

export default router;
