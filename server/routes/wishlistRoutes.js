
import express from 'express';

import {
    addToWishlist,
    getWishlist,
    removeFromWishlist,
    updateWishlistStatus
} from '../controllers/wishlistController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All wishlist routes require login
router.use(protect);

// Add product to wishlist
router.post('/', addToWishlist);

// Get child's wishlist
router.get('/:childId', getWishlist);

// Remove product from wishlist
router.delete('/:childId/:wishlistId', removeFromWishlist);

// Parent approves or rejects wishlist item
router.put('/:wishlistId/status', updateWishlistStatus);

export default router;
