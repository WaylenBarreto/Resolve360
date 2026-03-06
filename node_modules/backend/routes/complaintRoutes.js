import express from 'express';
import {
    getComplaints,
    getComplaintById,
    addComplaint,
    updateComplaint
} from '../controllers/complaintController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(protect, getComplaints)
    .post(addComplaint);

router.route('/:id')
    .get(protect, getComplaintById)
    .put(protect, updateComplaint);

export default router;
