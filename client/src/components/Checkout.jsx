
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../services/api';

function Checkout() {
    const { cart } = useCart();

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });

    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [loading, setLoading] = useState(false);

    const items = cart?.items || [];

    const total = items.reduce(
        (sum, item) =>
            sum + (Number(item.product?.price) || 0) * item.quantity,
        0
    );

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (items.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        try {
            setLoading(true);

            const response = await API.post('/orders', {
                shippingAddress: formData,
                paymentMethod
            });

            alert(response.data.message || 'Order placed successfully!');

            window.location.href = '/orders';
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to place order. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center px-4">
                <h2 className="text-3xl font-bold text-gray-800">
                    Your cart is empty
                </h2>

                <p className="text-gray-500 mt-3">
                    Add products to your cart before checkout.
                </p>

                <Link
                    to="/"
                    className="mt-6 bg-pink-500 text-white px-6 py-3 rounded-lg"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">
                Checkout
            </h1>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">

                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-xl font-semibold mb-5">
                        Shipping Address
                    </h2>

                    {Object.keys(formData).map((field) => (
                        <input
                            key={field}
                            type="text"
                            name={field}
                            value={formData[field]}
                            onChange={handleChange}
                            placeholder={
                                field.charAt(0).toUpperCase() +
                                field.slice(1)
                            }
                            required
                            className="w-full border rounded-lg p-3 mb-4"
                        />
                    ))}

                    <h2 className="text-xl font-semibold mt-4 mb-3">
                        Payment Method
                    </h2>

                    <label className="flex gap-3 items-center mb-3">
                        <input
                            type="radio"
                            name="payment"
                            value="COD"
                            checked={paymentMethod === 'COD'}
                            onChange={() => setPaymentMethod('COD')}
                        />
                        Cash on Delivery
                    </label>

                    <label className="flex gap-3 items-center">
                        <input
                            type="radio"
                            name="payment"
                            value="Razorpay"
                            checked={paymentMethod === 'Razorpay'}
                            onChange={() => setPaymentMethod('Razorpay')}
                        />
                        Razorpay
                    </label>
                </div>

                <div className="bg-white shadow rounded-xl p-6 h-fit">
                    <h2 className="text-xl font-semibold mb-5">
                        Order Summary
                    </h2>

                    {items.map((item) => (
                        <div
                            key={item._id}
                            className="flex justify-between mb-4"
                        >
                            <span>
                                {item.product?.name} × {item.quantity}
                            </span>

                            <span>
                                ₹{(item.product?.price || 0) * item.quantity}
                            </span>
                        </div>
                    ))}

                    <hr className="my-4" />

                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg mt-6 disabled:opacity-50"
                    >
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default Checkout;
