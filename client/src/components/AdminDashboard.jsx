
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import {
    Package,
    FolderOpen,
    ShoppingBag,
    ArrowRight
} from 'lucide-react';

function AdminDashboard() {
    const [stats, setStats] = useState({
        products: 0,
        categories: 0,
        orders: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [productsRes, categoriesRes, ordersRes] =
                    await Promise.all([
                        API.get('/products'),
                        API.get('/categories'),
                        API.get('/orders/admin/all')
                    ]);

                setStats({
                    products: productsRes.data.products?.length || 0,
                    categories: categoriesRes.data.categories?.length || 0,
                    orders: ordersRes.data.orders?.length || 0
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load dashboard statistics.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const cards = [
        {
            title: 'Total Products',
            count: stats.products,
            icon: Package,
            link: '/admin/products',
            color: 'bg-blue-100 text-blue-600'
        },
        {
            title: 'Total Categories',
            count: stats.categories,
            icon: FolderOpen,
            link: '/admin/categories',
            color: 'bg-purple-100 text-purple-600'
        },
        {
            title: 'Total Orders',
            count: stats.orders,
            icon: ShoppingBag,
            link: '/admin/orders',
            color: 'bg-pink-100 text-pink-600'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Welcome */}
                <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl p-8 mb-8">
                    <h1 className="text-3xl font-bold">
                        Welcome to Kids-Mart Admin Panel!
                    </h1>

                    <p className="mt-3 text-pink-100">
                        Manage your products, categories and customer orders.
                    </p>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Dashboard Overview
                </h2>

                {loading ? (
                    <p className="text-gray-600">
                        Loading dashboard statistics...
                    </p>
                ) : error ? (
                    <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                        {error}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {cards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.title}
                                    className="bg-white rounded-2xl shadow p-6"
                                >
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-gray-500">
                                                {card.title}
                                            </p>

                                            <h3 className="text-4xl font-bold mt-3">
                                                {card.count}
                                            </h3>
                                        </div>

                                        <div className={`p-4 rounded-xl ${card.color}`}>
                                            <Icon size={30} />
                                        </div>
                                    </div>

                                    <Link
                                        to={card.link}
                                        className="flex items-center gap-2 text-pink-600 font-semibold mt-6 hover:text-pink-800"
                                    >
                                        Manage Now
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            );
                        })}

                    </div>
                )}

                {/* Quick Links */}
                <div className="bg-white rounded-2xl shadow p-6 mt-8">

                    <h2 className="text-xl font-bold mb-5">
                        Quick Management
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <Link
                            to="/admin/products"
                            className="border rounded-xl p-5 hover:bg-pink-50"
                        >
                            <Package className="text-pink-500 mb-3" />
                            <h3 className="font-bold">Manage Products</h3>
                            <p className="text-sm text-gray-500">
                                Add, edit and delete products.
                            </p>
                        </Link>

                        <Link
                            to="/admin/categories"
                            className="border rounded-xl p-5 hover:bg-pink-50"
                        >
                            <FolderOpen className="text-purple-500 mb-3" />
                            <h3 className="font-bold">Manage Categories</h3>
                            <p className="text-sm text-gray-500">
                                Manage product categories.
                            </p>
                        </Link>

                        <Link
                            to="/admin/orders"
                            className="border rounded-xl p-5 hover:bg-pink-50"
                        >
                            <ShoppingBag className="text-blue-500 mb-3" />
                            <h3 className="font-bold">Manage Orders</h3>
                            <p className="text-sm text-gray-500">
                                View and update customer orders.
                            </p>
                        </Link>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;
