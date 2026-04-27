import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const OrderHistory = () => {
    const { isLoggedIn } = useAuth();
    const [orders, setOrders] = useState([]);
    
    useEffect(() => {
        if (!isLoggedIn) {
            window.location.href = '/login';
            return;
        }
        
        const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        setOrders(savedOrders);
    }, [isLoggedIn]);
    
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    if (orders.length === 0) {
        return (
            <div className="history-page" style={{ padding: "40px 0", background: "#f8f9fa" }}>
                <div className="history-container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                    <div className="page-header" style={{ textAlign: "center", marginBottom: "40px" }}>
                        <h1 style={{ fontSize: "32px", color: "var(--color_heading)", marginBottom: "10px" }}><i className="fa-solid fa-clock-rotate-left"></i> Order History</h1>
                        <p>Your recent orders</p>
                    </div>
                    <div className="no-orders" style={{ textAlign: "center", padding: "60px", color: "#666" }}>
                        <i className="fa-solid fa-receipt" style={{ fontSize: "64px", opacity: 0.5, marginBottom: "20px", display: "block" }}></i>
                        <h3>No orders yet</h3>
                        <p>You haven't placed any orders yet. <a href="/">Start shopping</a></p>
                    </div>
                </div>
            </div>
        );
    }
    
    return (
        <div className="history-page" style={{ padding: "40px 0", background: "#f8f9fa" }}>
            <div className="history-container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
                <div className="page-header" style={{ textAlign: "center", marginBottom: "40px" }}>
                    <h1 style={{ fontSize: "32px", color: "var(--color_heading)", marginBottom: "10px" }}><i className="fa-solid fa-clock-rotate-left"></i> Order History</h1>
                    <p>Your recent orders</p>
                </div>
                
                <div className="orders-list" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    {orders.map(order => (
                        <div key={order.id} className="order-card" style={{ background: "white", borderRadius: "12px", padding: "25px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", borderLeft: "4px solid var(--main_color)" }}>
                            <div className="order-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "15px" }}>
                                <div>
                                    <div className="order-id" style={{ fontWeight: "bold", color: "var(--color_heading)" }}>#{order.id.toString().slice(-6)}</div>
                                    <div className="order-date" style={{ color: "#666", fontSize: "14px" }}>{formatDate(order.date)}</div>
                                </div>
                                <div className="order-status" style={{ padding: "5px 15px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", background: "#d4edda", color: "#155724" }}>
                                    Confirmed
                                </div>
                                <div className="order-total" style={{ fontSize: "24px", fontWeight: "bold", color: "var(--main_color)" }}>{Math.round(order.total).toLocaleString()} FCFA</div>
                            </div>
                            
                            <div className="order-items" style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
                                {order.items.map((item, index) => (
                                    <div key={index} className="order-item-row" style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #eee" }}>
                                        <div className="item-details" style={{ display: "flex", gap: "15px", alignItems: "center", flex: 1 }}>
                                            <span className="item-name" style={{ fontWeight: "500" }}>{item.name}</span>
                                            <span className="item-qty" style={{ color: "#666" }}>x{item.quantity}</span>
                                        </div>
                                        <span>{Math.round(item.price * item.quantity * 600).toLocaleString()} FCFA</span>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="order-details-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginTop: "20px", fontSize: "14px" }}>
                                <div className="detail-row" style={{ display: "flex", justifyContent: "space-between" }}>
                                    <span className="detail-label" style={{ fontWeight: "600", color: "#666" }}>Payment:</span>
                                    <span>{order.paymentMethod === 'card' ? 'Card' : order.paymentMethod === 'wave' ? 'Wave Money' : order.paymentMethod === 'wizall' ? 'Wizall' : 'Orange Money'}</span>
                                </div>
                                <div className="detail-row" style={{ display: "flex", justifyContent: "space-between" }}>
                                    <span className="detail-label" style={{ fontWeight: "600", color: "#666" }}>Delivery to:</span>
                                    <span>{order.customer.name}</span>
                                </div>
                                <div className="detail-row" style={{ display: "flex", justifyContent: "space-between" }}>
                                    <span className="detail-label" style={{ fontWeight: "600", color: "#666" }}>Address:</span>
                                    <span>{order.customer.address}</span>
                                </div>
                                <div className="detail-row" style={{ display: "flex", justifyContent: "space-between" }}>
                                    <span className="detail-label" style={{ fontWeight: "600", color: "#666" }}>Email:</span>
                                    <span>{order.customer.email}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OrderHistory;