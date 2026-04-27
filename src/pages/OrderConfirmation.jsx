import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const OrderConfirmation = () => {
    const [order, setOrder] = useState(null);
    
    useEffect(() => {
        const lastOrder = localStorage.getItem('lastOrder');
        if (lastOrder) {
            setOrder(JSON.parse(lastOrder));
        }
    }, []);
    
    if (!order) {
        return (
            <div className="confirmation-page" style={{ padding: "60px 0", minHeight: "calc(100vh - 350px)" }}>
                <div className="container" style={{ textAlign: "center" }}>
                    <p>No order found</p>
                    <Link to="/" className="continue-shopping" style={{ display: "inline-block", padding: "15px 40px", background: "var(--main_color)", color: "white", textDecoration: "none", borderRadius: "50px", fontWeight: "bold" }}>Continue Shopping</Link>
                </div>
            </div>
        );
    }
    
    return (
        <div className="confirmation-page" style={{ padding: "60px 0", minHeight: "calc(100vh - 350px)", background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)" }}>
            <div className="container">
                <div className="confirmation-card" style={{ background: "white", borderRadius: "20px", padding: "40px", maxWidth: "800px", margin: "0 auto", boxShadow: "0 20px 40px rgba(0,0,0,0.1)", textAlign: "center" }}>
                    <div className="success-icon" style={{ width: "100px", height: "100px", background: "#28a745", color: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "50px", margin: "0 auto 30px" }}>
                        <i className="fa-solid fa-check"></i>
                    </div>
                    
                    <h1 style={{ fontSize: "36px", color: "#28a745", marginBottom: "15px" }}>Order Placed Successfully!</h1>
                    <h2 style={{ fontSize: "24px", color: "var(--color_heading)", marginBottom: "40px", fontWeight: "normal" }}>Thank you for your purchase</h2>
                    
                    <div className="order-details" style={{ background: "#f8f9fa", borderRadius: "15px", padding: "30px", margin: "30px 0", textAlign: "left" }}>
                        <h3 style={{ marginBottom: "20px" }}>Order Summary</h3>
                        <div className="order-items" style={{ marginBottom: "30px" }}>
                            {order.items.map((item, index) => (
                                <div key={index} className="order-item" style={{ display: "flex", justifyContent: "space-between", padding: "15px 0", borderBottom: "1px solid #dee2e6", flexWrap: "wrap", gap: "10px" }}>
                                    <div className="order-item-info" style={{ display: "flex", gap: "15px", alignItems: "center", flexWrap: "wrap" }}>
                                        <img src={item.img} alt={item.name} className="order-item-img" style={{ width: "60px", height: "60px", objectFit: "contain", background: "white", borderRadius: "8px", padding: "5px" }} />
                                        <div>
                                            <div className="order-item-name" style={{ fontWeight: "600", color: "var(--color_heading)" }}>{item.name}</div>
                                            <div className="order-item-quantity" style={{ color: "#6c757d", fontSize: "14px" }}>Quantity: {item.quantity}</div>
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: "bold" }}>{Math.round(item.price * item.quantity * 600).toLocaleString()} FCFA</div>
                                </div>
                            ))}
                        </div>
                        <div className="order-summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", padding: "10px 0", borderBottom: "1px dashed #dee2e6", flexWrap: "wrap" }}>
                            <span>Subtotal:</span>
                            <span>{Math.round(order.subtotal).toLocaleString()} FCFA</span>
                        </div>
                        <div className="order-summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", padding: "10px 0", borderBottom: "1px dashed #dee2e6", flexWrap: "wrap" }}>
                            <span>Shipping:</span>
                            <span>{order.shipping.toLocaleString()} FCFA</span>
                        </div>
                        {order.discount > 0 && (
                            <div className="order-summary-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", padding: "10px 0", borderBottom: "1px dashed #dee2e6", flexWrap: "wrap" }}>
                                <span>Discount:</span>
                                <span style={{ color: "#28a745" }}>-{Math.round(order.discount).toLocaleString()} FCFA</span>
                            </div>
                        )}
                        <div className="order-summary-row total" style={{ borderBottom: "none", fontSize: "24px", fontWeight: "bold", color: "var(--main_color)", marginTop: "20px", display: "flex", justifyContent: "space-between" }}>
                            <span>Total:</span>
                            <span>{Math.round(order.total).toLocaleString()} FCFA</span>
                        </div>
                        <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid #dee2e6" }}>
                            <p><strong>Delivery Address:</strong> {order.customer.address}</p>
                            <p><strong>Email:</strong> {order.customer.email}</p>
                            <p><strong>Phone:</strong> {order.customer.phone}</p>
                        </div>
                    </div>
                    
                    <Link to="/" className="continue-shopping" style={{ display: "inline-block", padding: "15px 40px", background: "var(--main_color)", color: "white", textDecoration: "none", borderRadius: "50px", fontWeight: "bold", fontSize: "18px" }}>
                        <i className="fa-solid fa-shop"></i> Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmation;