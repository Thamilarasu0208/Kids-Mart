
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: ''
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
            const response = await API.post('/auth/register', formData);

            localStorage.setItem('token', response.data.token);

            alert('Registration successful! Welcome to Kids-Mart 🎉');
            navigate('/');
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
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

                <h2 className="text-2xl font-bold text-center mt-6">
                    Parent Registration
                </h2>

                <form onSubmit={handleSubmit} className="mt-8 space-y-4">

                    {[
                        { name: 'name', label: 'Full Name', type: 'text' },
                        { name: 'email', label: 'Email Address', type: 'email' },
                        { name: 'password', label: 'Password', type: 'password' },
                        { name: 'phone', label: 'Phone Number', type: 'tel' },
                        { name: 'address', label: 'Address', type: 'text' }
                    ].map((field) => (
                        <div key={field.name}>
                            <label className="block font-semibold mb-2">
                                {field.label}
                            </label>

                            <input
                                type={field.type}
                                name={field.name}
                                value={formData[field.name]}
                                onChange={handleChange}
                                placeholder={`Enter ${field.label.toLowerCase()}`}
                                required={['name', 'email', 'password'].includes(field.name)}
                                minLength={field.name === 'password' ? 8 : undefined}
                                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-400"
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-pink-500 text-white font-bold py-3 rounded-xl hover:bg-pink-600 disabled:opacity-60"
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?{' '}
                    <Link to="/login" className="text-pink-500 font-bold">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
