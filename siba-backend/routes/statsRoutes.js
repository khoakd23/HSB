import express from 'express';
import { trackVisit, getStats } from '../controllers/statsController.js';

const router = express.Router();

router.post('/visit', trackVisit);
router.get('/', getStats);

export default router;
