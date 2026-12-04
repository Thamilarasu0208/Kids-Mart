
import { createContext, useContext, useState } from 'react';
import API from '../services/api';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState({ items: [] });

    const fetchCart = async () => {
        try {
            const response = await API.get('/cart');
            setCart(response.data.cart || { items: [] });
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        try {
            await API.post('/cart', {
                productId,
                quantity
            });

            await fetchCart();
            return true;
        } catch (error) {
            console.error('Error adding product to cart:', error);
            alert(error.response?.data?.message || 'Unable to add product to cart');
            return false;
        }
    };

    return (
        <CartContext.Provider value={{ cart, fetchCart, addToCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
