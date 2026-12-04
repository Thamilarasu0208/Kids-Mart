
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useCart } from '../context/CartContext';

function Login() {
    const { fetchCart } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await API.post('/auth/login', formData);

            localStorage.setItem('token', response.data.token);

            // Store logged-in user details
            localStorage.setItem(
                'user',
                JSON.stringify(response.data.user)
            );

            await fetchCart();

            alert('Login successful! Welcome to Kids-Mart 🎉');

            navigate('/');
        } catch (error) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            alert(
                error.response?.data?.message ||
                'Login failed. Please check your details.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-pink-50 flex items-center justify-center px-4 py-10">
            <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">

                <h1 className="text-3xl font-extrabold text-pink-500 text-center">
                    Kids-Mart 🧸
                </h1>

                <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
                    Parent Login
                </h2>

                <p className="text-gray-500 text-center mt-2">
                    Welcome back! Please sign in.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                    <div>
                        <label className="block font-semibold mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-pink-500 text-white font-bold py-3 rounded-xl hover:bg-pink-600 disabled:opacity-60"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="text-pink-500 font-bold"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
