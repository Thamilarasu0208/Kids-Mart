
import express from 'express';

import {
    addCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} from '../controllers/categoryController.js';

import protect from '../middleware/authMiddleware.js';
import admin from '../middleware/adminMiddleware.js';

const router = express.Router();

// All category routes require login
router.use(protect);

// View categories
router.get('/', getCategories);
router.get('/:id', getCategoryById);

// Admin-only category management
router.post('/', admin, addCategory);
router.put('/:id', admin, updateCategory);
router.delete('/:id', admin, deleteCategory);

export default router;
