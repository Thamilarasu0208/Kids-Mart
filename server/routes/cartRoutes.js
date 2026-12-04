
import express from 'express';

import {
    addToCart,
    getCart,
    updateCartItem,
    removeFromCart
} from '../controllers/cartController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All cart routes require authentication
router.use(protect);

// Add product to cart
router.post('/', addToCart);

// View cart
router.get('/', getCart);

// Update product quantity
router.put('/:itemId', updateCartItem);

// Remove product from cart
router.delete('/:itemId', removeFromCart);

export default router;
