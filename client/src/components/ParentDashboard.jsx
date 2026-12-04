
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function ParentDashboard() {
    const [parent, setParent] = useState(null);
    const [children, setChildren] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [profileResponse, childrenResponse] =
                    await Promise.all([
                        API.get('/auth/profile'),
                        API.get('/children')
                    ]);

                setParent(profileResponse.data.user);
                setChildren(childrenResponse.data.children || []);
            } catch (error) {
                console.error('Dashboard error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading dashboard...
            </div>
        );
    }

    if (!parent) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">
                    Please Login
                </h2>
                <Link
                    to="/login"
                    className="inline-block mt-5 bg-pink-500 text-white px-6 py-3 rounded-lg"
                >
                    Login
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-pink-50 px-4 py-10">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Parent Dashboard
                </h1>

                <p className="text-gray-600 mb-8">
                    Welcome back, {parent.name}! 👋
                </p>

                {/* Parent Profile */}
                <div className="bg-white rounded-xl shadow p-6 mb-8">
                    <h2 className="text-xl font-bold mb-5">
                        My Profile
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                        <p>
                            <strong>Name:</strong> {parent.name}
                        </p>

                        <p>
                            <strong>Email:</strong> {parent.email}
                        </p>

                        <p>
                            <strong>Phone:</strong> {parent.phone || 'Not provided'}
                        </p>

                        <p>
                            <strong>Address:</strong> {parent.address || 'Not provided'}
                        </p>
                    </div>
                </div>

                {/* Child Profiles */}
                <div className="bg-white rounded-xl shadow p-6 mb-8">
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-xl font-bold">
                            My Children
                        </h2>

                        <Link
                            to="/children"
                            className="bg-pink-500 text-white px-4 py-2 rounded-lg"
                        >
                            Manage Children
                        </Link>
                    </div>

                    {children.length === 0 ? (
                        <p className="text-gray-500">
                            No child profiles found.
                        </p>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-4">
                            {children.map((child) => (
                                <div
                                    key={child._id}
                                    className="border rounded-lg p-4"
                                >
                                    <h3 className="font-bold text-lg">
                                        {child.name}
                                    </h3>

                                    <p className="text-gray-600">
                                        Gender: {child.gender}
                                    </p>

                                    <p className="text-gray-600">
                                        Date of Birth: {
                                            child.dateOfBirth
                                                ? new Date(child.dateOfBirth).toLocaleDateString()
                                                : 'Not provided'
                                        }
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick Links */}
                <div className="grid md:grid-cols-2 gap-6">

                    <Link
                        to="/orders"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-lg"
                    >
                        <h2 className="text-xl font-bold">
                            📦 My Orders
                        </h2>
                        <p className="text-gray-600 mt-2">
                            View your order history.
                        </p>
                    </Link>

                    <Link
                        to="/wishlist"
                        className="bg-white rounded-xl shadow p-6 hover:shadow-lg"
                    >
                        <h2 className="text-xl font-bold">
                            ❤️ My Dream Box
                        </h2>
                        <p className="text-gray-600 mt-2">
                            View your children's wishlist.
                        </p>
                    </Link>

                </div>

            </div>
        </div>
    );
}

export default ParentDashboard;
