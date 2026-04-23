import express from 'express';
import prisma from '../lib/prisma.js';

import { handlePrismaError } from '../lib/errorHandlers.js';
import { createResidant, deleteUser, getAll, getSingleUser, updateUser } from '../controllers/residants.controller.js';

const router = express.Router();

// Get all residents
router.get('/', getAll);

// Create resident
router.post('/', createResidant);

// Get resident by ID
router.get('/:id',getSingleUser);

// Update resident (role, residentType, houseId, fullName, phoneNumber, email)
router.patch('/:id', updateUser);

// Delete resident — removes from Firebase Auth AND the database
router.delete('/:id', deleteUser);

export default router;
