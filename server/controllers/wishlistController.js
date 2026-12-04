
import Wishlist from '../models/Wishlist.js';
import Child from '../models/Child.js';
import Product from '../models/Product.js';

// Add Product to Child's Wishlist
export const addToWishlist = async (req, res) => {
    try {
        const { childId, productId, note } = req.body;

        if (!childId || !productId) {
            return res.status(400).json({
                success: false,
                message: 'Child ID and Product ID are required'
            });
        }

        // Verify child belongs to logged-in parent
        const child = await Child.findOne({
            _id: childId,
            parent: req.user._id
        });

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child not found'
            });
        }

        // Verify product exists and is active
        const product = await Product.findOne({
            _id: productId,
            isActive: true
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const wishlistItem = await Wishlist.create({
            child: childId,
            product: productId,
            note
        });

        res.status(201).json({
            success: true,
            message: 'Product added to My Dream Box',
            wishlistItem
        });

    } catch (error) {
        res.status(error.code === 11000 ? 409 : 500).json({
            success: false,
            message: error.code === 11000
                ? 'Product already exists in this wishlist'
                : error.message
        });
    }
};


// Get Child's Wishlist
export const getWishlist = async (req, res) => {
    try {
        const { childId } = req.params;

        const child = await Child.findOne({
            _id: childId,
            parent: req.user._id
        });

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child not found'
            });
        }

        const wishlist = await Wishlist.find({
            child: childId
        })
            .populate('product')
            .populate('child', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: wishlist.length,
            wishlist
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Remove Product from Wishlist
export const removeFromWishlist = async (req, res) => {
    try {
        const { childId } = req.params;

        const child = await Child.findOne({
            _id: childId,
            parent: req.user._id
        });

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child not found'
            });
        }

        const wishlistItem = await Wishlist.findOneAndDelete({
            _id: req.params.wishlistId,
            child: childId
        });

        if (!wishlistItem) {
            return res.status(404).json({
                success: false,
                message: 'Wishlist item not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product removed from My Dream Box'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Parent Approves or Rejects a Wishlist Item
export const updateWishlistStatus = async (req, res) => {
    try {
        const { childId, status } = req.body;

        if (!['Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Status must be Approved or Rejected'
            });
        }

        const child = await Child.findOne({
            _id: childId,
            parent: req.user._id
        });

        if (!child) {
            return res.status(404).json({
                success: false,
                message: 'Child not found'
            });
        }

        const wishlistItem = await Wishlist.findOneAndUpdate(
            {
                _id: req.params.wishlistId,
                child: childId
            },
            { status },
            { new: true, runValidators: true }
        ).populate('product');

        if (!wishlistItem) {
            return res.status(404).json({
                success: false,
                message: 'Wishlist item not found'
            });
        }

        res.status(200).json({
            success: true,
            message: `Wishlist item ${status.toLowerCase()} successfully`,
            wishlistItem
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
