
import express from 'express';

import {
    addChild,
    getChildren,
    getChildById,
    updateChild,
    deleteChild
} from '../controllers/childController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All child routes require parent authentication
router.use(protect);

// Add a child
router.post('/', addChild);

// Get all children
router.get('/', getChildren);

// Get one child
router.get('/:id', getChildById);

// Update a child
router.put('/:id', updateChild);

// Delete a child
router.delete('/:id', deleteChild);

export default router;
