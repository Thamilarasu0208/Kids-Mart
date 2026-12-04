
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import API from '../services/api';

function Cart() {
    const { cart, fetchCart } = useCart();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (item, quantity) => {
        if (quantity < 1) return;

        try {
            setLoading(true);

            await API.put(`/cart/${item._id}`, {
                quantity
            });

            await fetchCart();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to update quantity'
            );
        } finally {
            setLoading(false);
        }
    };

    const removeItem = async (itemId) => {
        if (!window.confirm('Remove this product from your cart?')) {
            return;
        }

        try {
            setLoading(true);

            await API.delete(`/cart/${itemId}`);

            await fetchCart();

            alert('Product removed successfully!');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to remove product'
            );
        } finally {
            setLoading(false);
        }
    };

    const items = cart?.items || [];

    const total = items.reduce((sum, item) => {
        return sum +
            (Number(item.product?.price) || 0) *
            item.quantity;
    }, 0);

    return (
        <div className="min-h-screen bg-pink-50 px-4 py-10">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-extrabold text-gray-800 mb-8">
                    My Shopping Cart 🛒
                </h1>

                {items.length === 0 ? (

                    <div className="bg-white rounded-2xl shadow p-10 text-center">

                        <ShoppingBag
                            size={60}
                            className="mx-auto text-pink-400 mb-4"
                        />

                        <h2 className="text-2xl font-bold">
                            Your cart is empty!
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Discover something special for your little ones.
                        </p>

                        <Link
                            to="/"
                            className="inline-block mt-6 bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        <div className="lg:col-span-2 space-y-4">

                            {items.map((item) => {

                                const product = item.product;

                                if (!product) return null;

                                return (
                                    <div
                                        key={item._id}
                                        className="bg-white rounded-2xl shadow p-5 flex flex-col sm:flex-row gap-5 items-center"
                                    >

                                        <img
                                            src={
                                                product.images?.[0] ||
                                                'https://placehold.co/120x120?text=Kids-Mart'
                                            }
                                            alt={product.name}
                                            className="w-28 h-28 object-cover rounded-xl"
                                        />

                                        <div className="flex-1 text-center sm:text-left">

                                            <h3 className="font-bold text-lg">
                                                {product.name}
                                            </h3>

                                            <p className="text-pink-600 font-bold mt-1">
                                                ₹{product.price}
                                            </p>

                                            <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">

                                                <button
                                                    disabled={loading || item.quantity <= 1}
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="p-2 rounded-lg bg-gray-100 hover:bg-pink-100 disabled:opacity-40"
                                                >
                                                    <Minus size={16} />
                                                </button>

                                                <span className="font-bold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    disabled={loading}
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="p-2 rounded-lg bg-gray-100 hover:bg-pink-100 disabled:opacity-40"
                                                >
                                                    <Plus size={16} />
                                                </button>

                                            </div>

                                        </div>

                                        <div className="text-center">

                                            <p className="font-bold text-lg">
                                                ₹{product.price * item.quantity}
                                            </p>

                                            <button
                                                disabled={loading}
                                                onClick={() =>
                                                    removeItem(item._id)
                                                }
                                                className="flex items-center gap-2 text-red-500 hover:text-red-700 mt-3"
                                            >
                                                <Trash2 size={17} />
                                                Remove
                                            </button>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                        <div className="bg-white rounded-2xl shadow p-6 h-fit">

                            <h2 className="text-xl font-bold mb-6">
                                Order Summary
                            </h2>

                            <div className="flex justify-between mb-4">
                                <span>Subtotal</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>

                            <div className="flex justify-between mb-4">
                                <span>Shipping</span>
                                <span className="text-green-600">
                                    Free
                                </span>
                            </div>

                            <hr className="my-4" />

                            <div className="flex justify-between text-xl font-bold">
                                <span>Total</span>
                                <span className="text-pink-600">
                                    ₹{total.toFixed(2)}
                                </span>
                            </div>

                            <button
                                disabled={loading}
                                onClick={() =>
                                    alert('Checkout will be implemented next!')
                                }
                                className="w-full mt-6 bg-pink-500 text-white py-3 rounded-xl font-bold hover:bg-pink-600 disabled:opacity-50"
                            >
                                Proceed to Checkout
                            </button>

                            <Link
                                to="/"
                                className="block text-center text-pink-500 mt-4"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Cart;
