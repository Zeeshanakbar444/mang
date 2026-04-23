import express from 'express';
import prisma from '../lib/prisma.js';
import { createExpenses, getAllExpenses } from '../controllers/expenses.controller.js';

const router = express.Router();

// Get all expenses
router.get('/', getAllExpenses);

// Record an expense
router.post('/', createExpenses);

export default router;
