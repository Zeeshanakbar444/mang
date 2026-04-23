import express from 'express';
import prisma from '../lib/prisma.js';
import { handlePrismaError } from '../lib/errorHandlers.js';
import { createStreet, getAllStreet } from '../controllers/street.controller.js';

const router = express.Router();

// Get all streets
router.get('/',getAllStreet);

// Create a street
router.post('/', createStreet);

export default router;
