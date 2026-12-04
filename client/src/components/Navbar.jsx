
import {
    ShoppingCart,
    Search,
    User,
    Heart,
    LayoutDashboard,
    Baby,
    Package,
    ShieldCheck,
    LogOut
} from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    const token = localStorage.getItem('token');

    const user = JSON.parse(
        localStorage.getItem('user') || 'null'
    );

    const isAdmin = token && user?.role === 'admin';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        navigate('/login');
        window.location.reload();
    };

    return (
        <header className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">

                {/* Logo */}
                <Link to="/" className="shrink-0">
                    <h1 className="text-3xl font-extrabold text-pink-500">
                        Kids-Mart 🧸
                    </h1>
                    <p className="text-xs text-gray-500">
                        Little Dreams, Big Happiness!
                    </p>
                </Link>

                {/* Search */}
                <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
                    <Search size={20} className="text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search toys, books, dresses..."
                        className="bg-transparent outline-none px-3 w-full"
                    />
                </div>

                {/* Navigation */}
                <nav className="flex flex-wrap items-center gap-4">

                    <Link
                        to="/wishlist"
                        className="flex items-center gap-1 text-gray-700 hover:text-pink-500"
                    >
                        <Heart size={20} />
                        <span>Wishlist</span>
                    </Link>

                    <Link
                        to="/cart"
                        className="flex items-center gap-1 text-gray-700 hover:text-pink-500"
                    >
                        <ShoppingCart size={20} />
                        <span>Cart</span>
                    </Link>

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-1 text-gray-700 hover:text-pink-500"
                    >
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>

                    <Link
                        to="/children"
                        className="flex items-center gap-1 text-gray-700 hover:text-pink-500"
                    >
                        <Baby size={20} />
                        <span>Children</span>
                    </Link>

                    <Link
                        to="/orders"
                        className="flex items-center gap-1 text-gray-700 hover:text-pink-500"
                    >
                        <Package size={20} />
                        <span>My Orders</span>
                    </Link>

                    {/* Admin Panel - Admin Only */}
                    {isAdmin && (
                        <div className="relative group">
                            <button
                                type="button"
                                className="flex items-center gap-1 text-purple-700 hover:text-purple-900 font-semibold"
                            >
                                <ShieldCheck size={20} />
                                <span>Admin Panel</span>
                            </button>

                            <div className="hidden group-hover:block absolute right-0 top-full pt-2 w-48 z-50">
                                <div className="bg-white shadow-lg rounded-lg border py-2">
                                        <Link
    to="/admin"
    className="block px-4 py-2 hover:bg-purple-50"
>
    Admin Dashboard
</Link>
                                    <Link
                                        to="/admin/products"
                                        className="block px-4 py-2 hover:bg-purple-50"
                                    >
                                        Manage Products
                                    </Link>

                                    <Link
                                        to="/admin/categories"
                                        className="block px-4 py-2 hover:bg-purple-50"
                                    >
                                        Manage Categories
                                    </Link>

                                    <Link
                                        to="/admin/orders"
                                        className="block px-4 py-2 hover:bg-purple-50"
                                    >
                                        Manage Orders
                                    </Link>

                                </div>
                            </div>
                        </div>
                    )}

                    {/* Login / Logout */}
                    {!token ? (
                        <Link
                            to="/login"
                            className="flex items-center gap-1 bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600"
                        >
                            <User size={18} />
                            Login
                        </Link>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-1 bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    )}

                </nav>
            </div>
        </header>
    );
}

export default Navbar;
