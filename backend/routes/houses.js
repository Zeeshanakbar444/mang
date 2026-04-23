import express from 'express';
import prisma from '../lib/prisma.js';
import { handlePrismaError } from '../lib/errorHandlers.js';
import { createHouse, deleteHouse, getAllHouse, updateHouse } from '../controllers/house.controller.js';

const router = express.Router();

// Get all houses
router.get('/', getAllHouse);

// Create a house
router.post('/', createHouse);

// Update a house
router.patch('/:id', updateHouse);

// Delete a house
router.delete('/:id', deleteHouse);

export default router;
