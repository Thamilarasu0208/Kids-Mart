
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.get('/orders/my-orders');
                setOrders(response.data.orders || []);
            } catch (error) {
                console.error('Error fetching orders:', error);
                alert(
                    error.response?.data?.message ||
                    'Unable to load your orders. Please log in.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-20 text-lg">
                Loading your orders...
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">
                My Orders
            </h1>

            {orders.length === 0 ? (
                <div className="text-center bg-white shadow rounded-xl p-10">
                    <h2 className="text-2xl font-semibold text-gray-700">
                        No orders yet
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Your orders will appear here after you place an order.
                    </p>

                    <Link
                        to="/"
                        className="inline-block mt-6 bg-pink-500 text-white px-6 py-3 rounded-lg"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="bg-white shadow rounded-xl p-6"
                        >
                            <div className="flex flex-wrap justify-between gap-3 mb-4">
                                <div>
                                    <h2 className="font-bold text-lg">
                                        Order #{order.orderId}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {order.createdAt
                                            ? new Date(order.createdAt).toLocaleDateString()
                                            : 'Date unavailable'}
                                    </p>
                                </div>

                                <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full h-fit">
                                    {order.orderStatus || order.status || 'Pending'}
                                </span>
                            </div>

                            {order.items?.map((item, index) => (
                                <div
                                    key={item._id || index}
                                    className="flex justify-between border-t py-3 gap-4"
                                >
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>

                                    <span>
                                        ₹{Number(item.price) * item.quantity}
                                    </span>
                                </div>
                            ))}

                            <div className="border-t pt-4 flex justify-between font-bold">
                                <span>Total Amount</span>
                                <span>₹{order.totalAmount ?? order.totalPrice ?? 0}</span>
                            </div>

                            <p className="text-sm text-gray-500 mt-3">
                                Payment: {order.paymentMethod || 'Not specified'}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyOrders;
