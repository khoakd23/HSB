import express from 'express';
import {
  getAllWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  restockWarehouse,
  deleteWarehouse
} from '../controllers/warehouseController.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllWarehouses);
router.get('/:id', getWarehouseById);
router.post('/', authMiddleware, createWarehouse);
router.put('/:id', authMiddleware, updateWarehouse);
router.post('/:id/restock', authMiddleware, restockWarehouse);
router.delete('/:id', authMiddleware, deleteWarehouse);

export default router;
