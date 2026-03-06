import express from 'express';
import { analyzeComplaint, suggestResponse, getRootCauseClusters, getStormAlerts } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/analyze', protect, analyzeComplaint);
router.post('/suggest-response', protect, suggestResponse);
router.get('/clusters', protect, getRootCauseClusters);
router.get('/storm-alerts', protect, getStormAlerts);

export default router;
