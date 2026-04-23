import express from 'express';
import prisma from '../lib/prisma.js';
import { handlePrismaError } from '../lib/errorHandlers.js';
import { createComplaint, getAllComplaint, updateComplaintStatus } from '../controllers/complaint.controller.js';

const router = express.Router();

// Get all complaints
router.get('/', getAllComplaint);

// Create complaint
router.post('/', createComplaint);

// Update complaint status (Admin only — state machine)
router.patch('/:id/status', updateComplaintStatus);

export default router;
