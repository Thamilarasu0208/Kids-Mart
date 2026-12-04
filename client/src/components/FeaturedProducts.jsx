
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

function FeaturedProducts() {
    const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/products'
        );

        setProducts(response.data.data || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading products...</p>;
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800">
          Featured Products ⭐
        </h2>
        <p className="text-gray-500 mt-2">
          Discover our special picks for kids!
        </p>
      </div>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">
          No products available right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <div className="h-52 bg-pink-50 flex items-center justify-center">
                {product.images?.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-7xl">🧸</span>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-800">
                  {product.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {product.category}
                </p>

                <p className="text-pink-600 font-extrabold text-xl mt-3">
                  ₹{product.price}
                </p>

                <button
  onClick={async () => {
    const success = await addToCart(product._id, 1);

    if (success) {
      alert('Product added to your cart! 🛒');
    }
  }}
  className="mt-4 w-full bg-pink-500 text-white py-2 rounded-full flex items-center justify-center gap-2 hover:bg-pink-600"
>
  <ShoppingCart size={18} />
  Add to Cart
</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;
