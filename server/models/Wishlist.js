
import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({

    child: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Child',
        required: true
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },

    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },

    note: {
        type: String,
        default: ''
    }

}, {
    timestamps: true
});

// Prevent adding the same product twice
// to the same child's wishlist
wishlistSchema.index(
    { child: 1, product: 1 },
    { unique: true }
);

const Wishlist = mongoose.model('Wishlist', wishlistSchema);

export default Wishlist;
