
import { useEffect, useState } from 'react';
import API from '../services/api';

function Children() {
    const [children, setChildren] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        dateOfBirth: '',
        gender: 'Male'
    });

    const fetchChildren = async () => {
        try {
            const response = await API.get('/children');
            setChildren(response.data.children || []);
        } catch (error) {
            console.error('Error fetching children:', error);
            alert(
                error.response?.data?.message ||
                'Unable to load child profiles. Please log in.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchChildren();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            name: '',
            dateOfBirth: '',
            gender: 'Male'
        });
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await API.put(`/children/${editingId}`, formData);
                alert('Child profile updated successfully!');
            } else {
                await API.post('/children', formData);
                alert('Child profile added successfully!');
            }

            resetForm();
            await fetchChildren();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to save child profile.'
            );
        }
    };

    const handleEdit = (child) => {
        setEditingId(child._id);

        setFormData({
            name: child.name || '',
            dateOfBirth: child.dateOfBirth
                ? new Date(child.dateOfBirth).toISOString().split('T')[0]
                : '',
            gender: child.gender || 'Male'
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this child profile?')) {
            return;
        }

        try {
            await API.delete(`/children/${id}`);
            alert('Child profile deleted successfully!');
            await fetchChildren();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to delete child profile.'
            );
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading child profiles...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-pink-50 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-8">
                    My Children
                </h1>

                {/* Add / Edit Form */}
                <div className="bg-white rounded-xl shadow p-6 mb-8">
                    <h2 className="text-xl font-bold mb-5">
                        {editingId ? 'Edit Child Profile' : 'Add Child Profile'}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="grid md:grid-cols-2 gap-5">

                            <div>
                                <label className="block mb-2 font-medium">
                                    Child Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter child name"
                                    required
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Date of Birth
                                </label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    required
                                    className="w-full border rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium">
                                    Gender
                                </label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3"
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                type="submit"
                                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg"
                            >
                                {editingId ? 'Update Profile' : 'Add Child'}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-200 px-6 py-3 rounded-lg"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Child List */}
                <div className="bg-white rounded-xl shadow p-6">
                    <h2 className="text-xl font-bold mb-5">
                        Saved Child Profiles
                    </h2>

                    {children.length === 0 ? (
                        <p className="text-gray-500">
                            No child profiles found.
                        </p>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-5">
                            {children.map((child) => (
                                <div
                                    key={child._id}
                                    className="border rounded-xl p-5"
                                >
                                    <h3 className="text-lg font-bold">
                                        {child.name}
                                    </h3>

                                    <p className="text-gray-600 mt-2">
                                        Gender: {child.gender}
                                    </p>

                                    <p className="text-gray-600">
                                        Date of Birth: {
                                            child.dateOfBirth
                                                ? new Date(child.dateOfBirth).toLocaleDateString()
                                                : 'Not available'
                                        }
                                    </p>

                                    <div className="flex gap-3 mt-5">
                                        <button
                                            onClick={() => handleEdit(child)}
                                            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(child._id)}
                                            className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Children;
