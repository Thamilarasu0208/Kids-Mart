
import express from 'express';
import admin from '../middleware/adminMiddleware.js';

import {
    placeOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    updateOrderStatus,
    getAllOrders
} from '../controllers/orderController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', placeOrder);
router.get('/my-orders', getMyOrders);

// Admin - Get all orders
router.get('/admin/all', admin, getAllOrders);

// Order details and actions
router.get('/:id', getOrderById);
router.put('/:id/cancel', cancelOrder);
router.put('/:id/status', admin, updateOrderStatus);

export default router;
