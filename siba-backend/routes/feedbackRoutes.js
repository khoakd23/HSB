import express from 'express';
import { createFeedback, getAllFeedbacks, updateFeedbackStatus, deleteFeedback } from '../controllers/feedbackController.js';

const router = express.Router();

router.post('/', createFeedback);
router.get('/', getAllFeedbacks); // Should eventually add admin middleware
router.put('/:id', updateFeedbackStatus);
router.delete('/:id', deleteFeedback);

export default router;
