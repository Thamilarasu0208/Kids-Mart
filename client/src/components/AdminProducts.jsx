
import { useEffect, useState } from 'react';
import API from '../services/api';

const categories = [
  'Toys',
  'Snacks',
  'Dresses',
  'Shoes',
  'Books',
  'School Accessories',
  'Educational Toys'
];

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [images, setImages] = useState([]);

  const initialForm = {
    name: '',
    description: '',
    price: '',
    category: 'Toys',
    brand: '',
    stock: '',
    ageGroup: ''
  };

  const [form, setForm] = useState(initialForm);

  const fetchProducts = async () => {
    try {
      const response = await API.get('/products');
      setProducts(response.data.products || []);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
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
        await API.put(`/products/${editingId}`, {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        });
        setMessage('Product updated successfully!');
      } else {
        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
          formData.append(key, value);
        });

        Array.from(images).forEach((image) => {
          formData.append('images', image);
        });

        await API.post('/products', formData);
        setMessage('Product added successfully!');
      }

      setForm(initialForm);
      setImages([]);
      setEditingId(null);
      fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price ?? '',
      category: product.category || 'Toys',
      brand: product.brand || '',
      stock: product.stock ?? '',
      ageGroup: product.ageGroup || ''
    });
    setImages([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await API.delete(`/products/${id}`);
      setMessage('Product deleted successfully!');
      fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete product');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setImages([]);
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-pink-600 mb-2">
          Admin - Product Management
        </h1>

        <p className="text-gray-600 mb-6">
          Add, update and manage Kids-Mart products.
        </p>

        {message && (
          <div className="bg-white border border-pink-200 text-pink-700 p-3 rounded-lg mb-5">
            {message}
          </div>
        )}

        {/* Product Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow p-6 mb-8"
        >
          <h2 className="text-xl font-bold mb-5">
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Product Name"
              className="border p-3 rounded-lg"
              required
            />

            <input
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Brand"
              className="border p-3 rounded-lg"
            />

            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              className="border p-3 rounded-lg"
              required
            />

            <input
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
              placeholder="Stock"
              className="border p-3 rounded-lg"
              required
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <input
              name="ageGroup"
              value={form.ageGroup}
              onChange={handleChange}
              placeholder="Age Group (e.g. 3-5 years)"
              className="border p-3 rounded-lg"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Product Description"
              className="border p-3 rounded-lg md:col-span-2"
              rows="4"
              required
            />

            {!editingId && (
              <div className="md:col-span-2">
                <label className="block font-medium mb-2">
                  Product Images (Maximum 5)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setImages(e.target.files)}
                  className="border p-3 rounded-lg w-full"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Select up to 5 images.
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-5">
            <button
              type="submit"
              className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600"
            >
              {editingId ? 'Update Product' : 'Add Product'}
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

        {/* Product List */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-5">
            Existing Products ({products.length})
          </h2>

          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-500">No products available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="border rounded-xl p-4"
                >
                  {product.images?.[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-lg mb-3"
                    />
                  )}

                  <h3 className="font-bold text-lg">
                    {product.name}
                  </h3>

                  <p className="text-gray-600 text-sm">
                    {product.category}
                  </p>

                  <p className="font-semibold text-pink-600 mt-2">
                    ₹{product.price}
                  </p>

                  <p className="text-sm text-gray-500">
                    Stock: {product.stock}
                  </p>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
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

export default AdminProducts;
