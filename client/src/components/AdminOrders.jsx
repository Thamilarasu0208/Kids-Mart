
import { useEffect, useState } from 'react';
import API from '../services/api';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const statuses = [
        'Placed',
        'Confirmed',
        'Processing',
        'Shipped',
        'Delivered',
        'Cancelled'
    ];

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await API.get('/orders/admin/all');
            setOrders(response.data.orders || []);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to load orders.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (orderId, status) => {
        try {
            await API.put(`/orders/${orderId}/status`, {
                orderStatus: status
            });

            alert('Order status updated successfully!');
            fetchOrders();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Failed to update order status.'
            );
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-lg">Loading orders...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Order Management
                        </h1>
                        <p className="text-gray-500 mt-2">
                            View and manage customer orders
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Refresh
                    </button>
                </div>

                {error && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
                        {error}
                    </div>
                )}

                <div className="bg-white rounded-xl shadow p-5 mb-6">
                    <h2 className="text-xl font-semibold">
                        Total Orders: {orders.length}
                    </h2>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-10 text-center">
                        <h2 className="text-xl font-semibold text-gray-700">
                            No Orders Found
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Customer orders will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-white rounded-xl shadow p-5"
                            >
                                <div className="flex flex-col md:flex-row justify-between gap-4 border-b pb-4">
                                    <div>
                                        <h2 className="text-lg font-bold">
                                            {order.orderId}
                                        </h2>
                                        <p className="text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleString()}
                                        </p>
                                    </div>

                                    <div>
                                        <span className="font-semibold">
                                            ₹{order.totalAmount}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 py-5">
                                    <div>
                                        <h3 className="font-semibold mb-2">
                                            Customer Details
                                        </h3>
                                        <p>{order.parent?.name || 'N/A'}</p>
                                        <p className="text-gray-600">
                                            {order.parent?.email || 'N/A'}
                                        </p>
                                        <p className="text-gray-600">
                                            {order.parent?.phone || 'N/A'}
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="font-semibold mb-2">
                                            Shipping Address
                                        </h3>
                                        <p>{order.shippingAddress?.name}</p>
                                        <p>{order.shippingAddress?.phone}</p>
                                        <p className="text-gray-600">
                                            {order.shippingAddress?.address},
                                            {' '}{order.shippingAddress?.city},
                                            {' '}{order.shippingAddress?.state}
                                        </p>
                                        <p className="text-gray-600">
                                            PIN: {order.shippingAddress?.pincode}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t border-b py-4">
                                    <h3 className="font-semibold mb-3">
                                        Ordered Products
                                    </h3>

                                    {order.items?.map((item, index) => (
                                        <div
                                            key={item._id || index}
                                            className="flex justify-between gap-4 py-2"
                                        >
                                            <div>
                                                <p className="font-medium">
                                                    {item.name}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-medium">
                                                ₹{item.price * item.quantity}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col md:flex-row justify-between gap-4 pt-4">
                                    <div>
                                        <p>
                                            Payment Method:{' '}
                                            <strong>{order.paymentMethod}</strong>
                                        </p>
                                        <p>
                                            Payment Status:{' '}
                                            <strong>{order.paymentStatus}</strong>
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block font-semibold mb-2">
                                            Order Status
                                        </label>

                                        <select
                                            value={order.orderStatus}
                                            onChange={(e) =>
                                                updateStatus(
                                                    order._id,
                                                    e.target.value
                                                )
                                            }
                                            className="border rounded-lg px-4 py-2 w-full md:w-48"
                                        >
                                            {statuses.map((status) => (
                                                <option
                                                    key={status}
                                                    value={status}
                                                >
                                                    {status}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminOrders;
