import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import Home from './pages/Home';
import About from './pages/About';
import Accessories from './pages/Accessories';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProductDetail from './pages/ProductDetail';
import Admin from './pages/Admin';
import OrderHistory from './pages/OrderHistory';
import OrderConfirmation from './pages/OrderConfirmation';

function App() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    
    const toggleCart = () => setIsCartOpen(!isCartOpen);
    
    return (
        <>
            <Header toggleCart={toggleCart} />
            <CartSidebar isOpen={isCartOpen} toggleCart={toggleCart} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/accessories" element={<Accessories />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/order-history" element={<OrderHistory />} />
                <Route path="/order-confirmation" element={<OrderConfirmation />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;