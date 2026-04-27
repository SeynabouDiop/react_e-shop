import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [cartCount, setCartCount] = useState(0);
    const [cartTotal, setCartTotal] = useState(0);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                const parsed = JSON.parse(savedCart);
                if (Array.isArray(parsed)) {
                    setCart(parsed);
                }
            } catch (e) {
                console.error('Error parsing cart:', e);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartStats();
    }, [cart]);

    const updateCartStats = () => {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        setCartCount(count);
        setCartTotal(total);
    };

    const addToCart = (product, quantity = 1) => {
        setCart(prevCart => {
            const existingIndex = prevCart.findIndex(item => item.id === product.id);
            if (existingIndex !== -1) {
                const updated = [...prevCart];
                updated[existingIndex].quantity += quantity;
                return updated;
            } else {
                return [...prevCart, { ...product, quantity }];
            }
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, change) => {
        setCart(prevCart => {
            const existingIndex = prevCart.findIndex(item => item.id === productId);
            if (existingIndex !== -1) {
                const updated = [...prevCart];
                const newQuantity = updated[existingIndex].quantity + change;
                if (newQuantity <= 0) {
                    return updated.filter(item => item.id !== productId);
                }
                updated[existingIndex].quantity = newQuantity;
                return updated;
            }
            return prevCart;
        });
    };

    const clearCart = () => {
        setCart([]);
    };

    const isInCart = (productId) => {
        return cart.some(item => item.id === productId);
    };

    const getItemQuantity = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    return (
        <CartContext.Provider value={{
            cart,
            cartCount,
            cartTotal,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            isInCart,
            getItemQuantity
        }}>
            {children}
        </CartContext.Provider>
    );
};