import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Cart = () => {
    const navigate = useNavigate();
    const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
    const { isLoggedIn } = useAuth();
    const [deliveryInfo, setDeliveryInfo] = useState({
        email: '',
        name: '',
        address: '',
        phone: ''
    });
    const [paymentMethod, setPaymentMethod] = useState('');
    const [coupon, setCoupon] = useState('');
    const [discount, setDiscount] = useState(0);
    
    const shippingCost = cart.length > 0 ? 5000 : 0;
    const subtotalFCFA = cartTotal * 600;
    const totalFCFA = subtotalFCFA + shippingCost - discount;
    
    const handleQuantityChange = (productId, change) => {
        updateQuantity(productId, change);
    };
    
    const handleRemoveItem = (productId) => {
        removeFromCart(productId);
    };
    
    const handleDeliveryChange = (e) => {
        setDeliveryInfo({ ...deliveryInfo, [e.target.name]: e.target.value });
    };
    
    const applyCoupon = () => {
        if (coupon.toUpperCase() === 'SAVE10') {
            setDiscount(subtotalFCFA * 0.1);
            alert('Coupon applied! 10% discount');
        } else if (coupon.toUpperCase() === 'WELCOME20') {
            setDiscount(subtotalFCFA * 0.2);
            alert('Coupon applied! 20% discount');
        } else if (coupon) {
            alert('Invalid coupon code');
        }
    };
    
    const placeOrder = () => {
        if (!isLoggedIn) {
            alert('Please login to place order');
            navigate('/login');
            return;
        }
        
        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }
        
        if (!deliveryInfo.email || !deliveryInfo.name || !deliveryInfo.address || !deliveryInfo.phone) {
            alert('Please fill all delivery information');
            return;
        }
        
        if (!paymentMethod) {
            alert('Please select a payment method');
            return;
        }
        
        const order = {
            id: Date.now(),
            items: cart,
            subtotal: subtotalFCFA,
            shipping: shippingCost,
            discount: discount,
            total: totalFCFA,
            date: new Date().toISOString(),
            customer: deliveryInfo,
            paymentMethod: paymentMethod
        };
        
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.unshift(order);
        localStorage.setItem('orders', JSON.stringify(orders.slice(0, 50)));
        localStorage.setItem('lastOrder', JSON.stringify(order));
        
        clearCart();
        
        alert('Order placed successfully!');
        navigate('/order-confirmation');
    };
    
    if (cart.length === 0) {
        return (
            <div className="cart-page" style={{ padding: "40px 0", background: "#f8f9fa", minHeight: "calc(100vh - 350px)" }}>
                <div className="container">
                    <div className="empty-cart-message" style={{ textAlign: "center", padding: "50px" }}>
                        <i className="fa-solid fa-cart-shopping" style={{ fontSize: "80px", color: "#ddd", marginBottom: "20px" }}></i>
                        <p style={{ fontSize: "20px", color: "#666", marginBottom: "30px" }}>Your cart is empty</p>
                        <Link to="/" className="continue-shopping-btn" style={{ display: "inline-block", padding: "12px 30px", background: "var(--main_color)", color: "white", textDecoration: "none", borderRadius: "8px", fontWeight: "600" }}>Continue Shopping</Link>
                    </div>
                </div>
            </div>
        );
    }
    
    return (
        <div className="cart-page" style={{ padding: "40px 0", background: "#f8f9fa", minHeight: "calc(100vh - 350px)" }}>
            <div className="container" style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
                <div className="cart-left" style={{ flex: 2, minWidth: "300px" }}>
                    <div className="cart-section" style={{ background: "white", borderRadius: "12px", padding: "25px", marginBottom: "25px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
                        <h2 style={{ fontSize: "22px", marginBottom: "20px", color: "var(--color_heading)", borderBottom: "2px solid var(--main_color)", paddingBottom: "10px" }}>Shopping Cart</h2>
                        {cart.map(item => (
                            <div key={item.id} className="cart-item" style={{ display: "flex", gap: "20px", padding: "20px 0", borderBottom: "1px solid #eee", flexWrap: "wrap" }}>
                                <img src={item.img} alt={item.name} className="cart-item-img" style={{ width: "100px", height: "100px", objectFit: "contain", background: "#f8f9fa", borderRadius: "8px", padding: "10px" }} />
                                <div className="cart-item-details" style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: "18px", marginBottom: "8px", color: "var(--color_heading)" }}>{item.name}</h4>
                                    <div className="cart-item-price" style={{ fontSize: "20px", fontWeight: "bold", color: "var(--main_color)", marginBottom: "10px" }}>${item.price}</div>
                                    <div className="cart-item-controls" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                                        <div className="quantity-control" style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: "6px", overflow: "hidden" }}>
                                            <button onClick={() => handleQuantityChange(item.id, -1)} style={{ width: "35px", height: "35px", background: "white", border: "none", cursor: "pointer", fontSize: "18px" }}>-</button>
                                            <span style={{ width: "40px", textAlign: "center", fontWeight: "bold" }}>{item.quantity}</span>
                                            <button onClick={() => handleQuantityChange(item.id, 1)} style={{ width: "35px", height: "35px", background: "white", border: "none", cursor: "pointer", fontSize: "18px" }}>+</button>
                                        </div>
                                        <i className="fa-regular fa-trash-can remove-item" onClick={() => handleRemoveItem(item.id)} style={{ color: "#dc3545", cursor: "pointer", fontSize: "18px" }}></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="delivery-form" style={{ background: "white", borderRadius: "12px", padding: "25px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
                        <h2 style={{ fontSize: "22px", marginBottom: "20px", color: "var(--color_heading)", borderBottom: "2px solid var(--main_color)", paddingBottom: "10px" }}>Delivery Address</h2>
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Email</label>
                            <input type="email" name="email" value={deliveryInfo.email} onChange={handleDeliveryChange} placeholder="Enter your email" style={{ width: "100%", padding: "12px 15px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "15px" }} required />
                        </div>
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Full Name</label>
                            <input type="text" name="name" value={deliveryInfo.name} onChange={handleDeliveryChange} placeholder="Enter your full name" style={{ width: "100%", padding: "12px 15px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "15px" }} required />
                        </div>
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Address</label>
                            <input type="text" name="address" value={deliveryInfo.address} onChange={handleDeliveryChange} placeholder="Enter your address" style={{ width: "100%", padding: "12px 15px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "15px" }} required />
                        </div>
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Phone Number</label>
                            <input type="tel" name="phone" value={deliveryInfo.phone} onChange={handleDeliveryChange} placeholder="Enter your phone number" style={{ width: "100%", padding: "12px 15px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "15px" }} required />
                        </div>
                    </div>
                </div>
                
                <div className="cart-right" style={{ flex: 1, minWidth: "280px" }}>
                    <div className="order-summary" style={{ background: "white", borderRadius: "12px", padding: "25px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", position: "sticky", top: "200px" }}>
                        <h3 style={{ fontSize: "20px", marginBottom: "20px", color: "var(--color_heading)" }}>Order Summary</h3>
                        <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid #eee" }}>
                            <span>Subtotal:</span>
                            <span>{Math.round(subtotalFCFA).toLocaleString()} FCFA</span>
                        </div>
                        <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid #eee" }}>
                            <span>Shipping:</span>
                            <span>{shippingCost.toLocaleString()} FCFA</span>
                        </div>
                        {discount > 0 && (
                            <div className="summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", paddingBottom: "15px", borderBottom: "1px solid #eee" }}>
                                <span>Discount:</span>
                                <span style={{ color: "#28a745" }}>-{Math.round(discount).toLocaleString()} FCFA</span>
                            </div>
                        )}
                        <div className="summary-row total" style={{ borderBottom: "none", fontSize: "20px", fontWeight: "bold", color: "var(--main_color)", marginBottom: "25px" }}>
                            <span>Total:</span>
                            <span>{Math.round(totalFCFA).toLocaleString()} FCFA</span>
                        </div>
                        
                        <div className="coupon-section" style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                            <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" style={{ flex: 1, padding: "12px 15px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "15px" }} />
                            <button className="apply-coupon" onClick={applyCoupon} style={{ padding: "12px 25px", background: "var(--main_color)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>Apply</button>
                        </div>
                        
                        <div className="payment-methods" style={{ margin: "20px 0" }}>
                            <h4 style={{ marginBottom: "15px" }}>Payment Method</h4>
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                                    <input type="radio" name="payment" value="card" onChange={(e) => setPaymentMethod(e.target.value)} /> Card <i className="fa-solid fa-credit-card"></i>
                                </label>
                                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                                    <input type="radio" name="payment" value="wave" onChange={(e) => setPaymentMethod(e.target.value)} /> Wave Money
                                </label>
                                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                                    <input type="radio" name="payment" value="wizall" onChange={(e) => setPaymentMethod(e.target.value)} /> Wizall
                                </label>
                                <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                                    <input type="radio" name="payment" value="om" onChange={(e) => setPaymentMethod(e.target.value)} /> Orange Money
                                </label>
                            </div>
                        </div>
                        
                        <button className="checkout-btn" onClick={placeOrder} style={{ width: "100%", padding: "15px", background: "var(--main_color)", color: "white", border: "none", borderRadius: "8px", fontSize: "18px", fontWeight: "bold", cursor: "pointer" }}>
                            Place Order <i className="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;