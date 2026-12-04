
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';

import Cart from './components/Cart';
import Login from './components/Login';
import Register from './components/Register';
import Checkout from './components/Checkout';
import MyOrders from './components/MyOrders';
import ParentDashboard from './components/ParentDashboard';
import Children from './components/Children';
import MyDreamBox from './components/MyDreamBox';

import AdminProducts from './components/AdminProducts';
import AdminCategories from './components/AdminCategories';
import AdminOrders from './components/AdminOrders';
import AdminRoute from './components/AdminRoute';

import { CartProvider } from './context/CartContext';
import AdminDashboard from './components/AdminDashboard';

function Home() {
    return (
        <>
            <Hero />
            <Categories />
            <FeaturedProducts />
        </>
    );
}

function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <Navbar />

                <Routes>

                    {/* Home */}
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    {/* Parent Pages */}
                    <Route
                        path="/cart"
                        element={<Cart />}
                    />

                    <Route
                        path="/checkout"
                        element={<Checkout />}
                    />

                    <Route
                        path="/orders"
                        element={<MyOrders />}
                    />

                    <Route
                        path="/dashboard"
                        element={<ParentDashboard />}
                    />

                    <Route
                        path="/children"
                        element={<Children />}
                    />

                    <Route
                        path="/wishlist"
                        element={<MyDreamBox />}
                    />

                    {/* Authentication */}
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    {/* Protected Admin Pages */}
                    <Route
                        path="/admin/products"
                        element={
                            <AdminRoute>
                                <AdminProducts />
                            </AdminRoute>
                        }
                    />

                    <Route
                        path="/admin/categories"
                        element={
                            <AdminRoute>
                                <AdminCategories />
                            </AdminRoute>
                        }
                    />

                    <Route
                        path="/admin/orders"
                        element={
                            <AdminRoute>
                                <AdminOrders />
                            </AdminRoute>
                        }
                    />
                    <Route
    path="/admin"
    element={
        <AdminRoute>
            <AdminDashboard />
        </AdminRoute>
    }
/>

                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
}

export default App;
