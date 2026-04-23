import express from 'express';
import prisma from '../lib/prisma.js';
import { generateBills, getAllBills, updateStatus } from '../controllers/bills.controller.js';

const router = express.Router();

// Get all billls
router.get('/', getAllBills);

// Generate monthly bills for all houses
router.post('/generate', generateBills);

// Update payment status
router.patch('/:id/status', updateStatus);

export default router;
