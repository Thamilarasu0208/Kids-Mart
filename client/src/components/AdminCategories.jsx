
import { useEffect, useState } from 'react';
import API from '../services/api';

function AdminCategories() {
  const initialForm = {
    name: '',
    description: '',
    image: ''
  };

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchCategories = async () => {
    try {
      const response = await API.get('/categories');
      setCategories(response.data.categories || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to load categories'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (editingId) {
        await API.put(`/categories/${editingId}`, form);
        setMessage('Category updated successfully!');
      } else {
        await API.post('/categories', form);
        setMessage('Category added successfully!');
      }

      setForm(initialForm);
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to save category'
      );
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setForm({
      name: category.name || '',
      description: category.description || '',
      image: category.image || ''
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await API.delete(`/categories/${id}`);
      setMessage('Category deleted successfully!');
      fetchCategories();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to delete category'
      );
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-pink-600 mb-2">
          Admin - Category Management
        </h1>

        <p className="text-gray-600 mb-6">
          Create and manage Kids-Mart categories.
        </p>

        {message && (
          <div className="bg-white border border-pink-200 text-pink-700 p-3 rounded-lg mb-5">
            {message}
          </div>
        )}

        {/* Category Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow p-6 mb-8"
        >
          <h2 className="text-xl font-bold mb-5">
            {editingId ? 'Edit Category' : 'Add New Category'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Category Name"
              className="border p-3 rounded-lg"
              required
            />

            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Category Image URL"
              className="border p-3 rounded-lg"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Category Description"
              className="border p-3 rounded-lg md:col-span-2"
              rows="4"
            />

          </div>

          <div className="flex gap-3 mt-5">
            <button
              type="submit"
              className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600"
            >
              {editingId ? 'Update Category' : 'Add Category'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="bg-gray-500 text-white px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Category List */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-5">
            Existing Categories ({categories.length})
          </h2>

          {loading ? (
            <p>Loading categories...</p>
          ) : categories.length === 0 ? (
            <p className="text-gray-500">No categories available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {categories.map((category) => (
                <div
                  key={category._id}
                  className="border rounded-xl p-4"
                >
                  {category.image && (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-40 object-cover rounded-lg mb-3"
                    />
                  )}

                  <h3 className="font-bold text-lg">
                    {category.name}
                  </h3>

                  <p className="text-gray-600 text-sm mt-2">
                    {category.description || 'No description'}
                  </p>

                  <div className="flex gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => handleEdit(category)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(category._id)}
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

export default AdminCategories;
