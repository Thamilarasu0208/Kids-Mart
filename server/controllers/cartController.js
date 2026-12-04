
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Add Product to Cart
export const addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (!productId || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'Valid product ID and quantity are required'
            });
        }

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

        if (quantity > product.stock) {
            return res.status(400).json({
                success: false,
                message: 'Requested quantity exceeds available stock'
            });
        }

        let cart = await Cart.findOne({ parent: req.user._id });

        if (!cart) {
            cart = await Cart.create({
                parent: req.user._id,
                items: [{ product: productId, quantity }]
            });
        } else {
            const existingItem = cart.items.find(
                item => item.product.toString() === productId
            );

            if (existingItem) {
                if (existingItem.quantity + quantity > product.stock) {
                    return res.status(400).json({
                        success: false,
                        message: 'Requested quantity exceeds available stock'
                    });
                }

                existingItem.quantity += quantity;
            } else {
                cart.items.push({ product: productId, quantity });
            }

            await cart.save();
        }

        cart = await Cart.findById(cart._id).populate('items.product');

        res.status(200).json({
            success: true,
            message: 'Product added to cart successfully',
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Parent Cart
export const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({
            parent: req.user._id
        }).populate('items.product');

        if (!cart) {
            return res.status(200).json({
                success: true,
                message: 'Cart is empty',
                cart: { items: [] }
            });
        }

        res.status(200).json({
            success: true,
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Product Quantity
export const updateCartItem = async (req, res) => {
    try {
        const { quantity } = req.body;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'Quantity must be a positive integer'
            });
        }

        const cart = await Cart.findOne({
            parent: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        const item = cart.items.id(req.params.itemId);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        const product = await Product.findOne({
            _id: item.product,
            isActive: true
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        if (quantity > product.stock) {
            return res.status(400).json({
                success: false,
                message: 'Requested quantity exceeds available stock'
            });
        }

        item.quantity = quantity;
        await cart.save();

        const updatedCart = await Cart.findById(cart._id)
            .populate('items.product');

        res.status(200).json({
            success: true,
            message: 'Cart quantity updated successfully',
            cart: updatedCart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Remove Product from Cart
export const removeFromCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            parent: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: 'Cart not found'
            });
        }

        const item = cart.items.id(req.params.itemId);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }

        item.deleteOne();
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'Product removed from cart successfully',
            cart
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
