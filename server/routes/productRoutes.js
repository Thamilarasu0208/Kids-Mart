
import express from 'express';
import upload from '../middleware/uploadMiddleware.js';

import {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';

import protect from '../middleware/authMiddleware.js';
import admin from '../middleware/adminMiddleware.js';

const router = express.Router();

// Public routes - anyone can browse products
router.get('/', getProducts);
router.get('/:id', getProductById);

// Admin-only routes - manage products
router.post('/', protect, admin, upload.array('images', 5), addProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

export default router;
