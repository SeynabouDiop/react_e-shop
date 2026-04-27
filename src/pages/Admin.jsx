import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Admin = () => {
    const { isAdmin, isLoggedIn } = useAuth();
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [productSearch, setProductSearch] = useState('');
    const [customerSearch, setCustomerSearch] = useState('');
    
    useEffect(() => {
        if (!isLoggedIn || !isAdmin) {
            window.location.href = '/login?admin=1';
            return;
        }
        loadData();
    }, [isAdmin, isLoggedIn]);
    
    const loadData = async () => {
        try {
            const productsRes = await fetch('/src/assets/products.json');
            const productsData = await productsRes.json();
            setProducts(productsData);
            
            const ordersData = JSON.parse(localStorage.getItem('orders') || '[]');
            setOrders(ordersData);
        } catch (error) {
            console.error('Error loading admin data:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const computeCustomers = () => {
        const customerMap = new Map();
        orders.forEach(order => {
            const key = `${order.customer.email}-${order.customer.name}`;
            if (!customerMap.has(key)) {
                customerMap.set(key, {
                    ...order.customer,
                    orderCount: 0,
                    totalSpent: 0
                });
            }
            const customer = customerMap.get(key);
            customer.orderCount++;
            customer.totalSpent += order.total;
        });
        return Array.from(customerMap.values()).sort((a, b) => b.totalSpent - a.totalSpent);
    };
    
    const filterProducts = () => {
        if (!productSearch) return products;
        return products.filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()));
    };
    
    const filterCustomers = () => {
        const customers = computeCustomers();
        if (!customerSearch) return customers;
        return customers.filter(c => 
            c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
            c.email.toLowerCase().includes(customerSearch.toLowerCase())
        );
    };
    
    const getStockClass = (stock) => {
        if (stock > 10) return 'stock-high';
        if (stock > 0) return 'stock-low';
        return 'stock-out';
    };
    
    const getStockText = (stock) => {
        if (stock > 0) return `${stock} in stock`;
        return 'Out of stock';
    };
    
    const editStock = (productId) => {
        const newStock = prompt('Enter new stock quantity:');
        if (newStock !== null && !isNaN(newStock) && newStock >= 0) {
            // In a real app, this would be an API call
            setProducts(prev => prev.map(p => 
                p.id === productId ? { ...p, stock: parseInt(newStock) } : p
            ));
            alert('Stock updated!');
        }
    };
    
    const lowStockCount = products.filter(p => p.stock < 10).length;
    const outStockCount = products.filter(p => p.stock === 0).length;
    const customers = computeCustomers();
    const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);
    
    if (loading) {
        return (
            <div className="loading-spinner">
                <i className="fa-solid fa-spinner fa-spin"></i>
            </div>
        );
    }
    
    return (
        <div className="admin-page" style={{ padding: "40px 0", background: "#f8f9fa", minHeight: "calc(100vh - 350px)" }}>
            <div className="admin-container" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 20px" }}>
                <div className="page-header" style={{ textAlign: "center", marginBottom: "40px", background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}>
                    <h1 style={{ fontSize: "36px", color: "var(--color_heading)", marginBottom: "10px" }}><i className="fa-solid fa-user-shield"></i> Admin Dashboard</h1>
                    <p style={{ color: "#666", fontSize: "18px" }}>Manage products and view customer orders</p>
                </div>
                
                <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginBottom: "40px" }}>
                    <div className="stat-card" style={{ background: "white", padding: "25px", borderRadius: "12px", textAlign: "center", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", borderLeft: "5px solid var(--main_color)" }}>
                        <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "var(--main_color)" }}>{products.length}</div>
                        <div className="stat-label" style={{ color: "#666", fontSize: "16px", marginTop: "5px" }}>Total Products</div>
                    </div>
                    <div className="stat-card" style={{ background: "white", padding: "25px", borderRadius: "12px", textAlign: "center", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", borderLeft: "5px solid #ffc107" }}>
                        <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "#ffc107" }}>{lowStockCount}</div>
                        <div className="stat-label" style={{ color: "#666", fontSize: "16px", marginTop: "5px" }}>Low Stock (&lt;10)</div>
                    </div>
                    <div className="stat-card" style={{ background: "white", padding: "25px", borderRadius: "12px", textAlign: "center", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", borderLeft: "5px solid #dc3545" }}>
                        <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "#dc3545" }}>{outStockCount}</div>
                        <div className="stat-label" style={{ color: "#666", fontSize: "16px", marginTop: "5px" }}>Out of Stock</div>
                    </div>
                    <div className="stat-card" style={{ background: "white", padding: "25px", borderRadius: "12px", textAlign: "center", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", borderLeft: "5px solid var(--main_color)" }}>
                        <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "var(--main_color)" }}>{customers.length}</div>
                        <div className="stat-label" style={{ color: "#666", fontSize: "16px", marginTop: "5px" }}>Active Customers</div>
                    </div>
                    <div className="stat-card" style={{ background: "white", padding: "25px", borderRadius: "12px", textAlign: "center", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", borderLeft: "5px solid var(--main_color)" }}>
                        <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "var(--main_color)" }}>{orders.length}</div>
                        <div className="stat-label" style={{ color: "#666", fontSize: "16px", marginTop: "5px" }}>Total Orders</div>
                    </div>
                    <div className="stat-card" style={{ background: "white", padding: "25px", borderRadius: "12px", textAlign: "center", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", borderLeft: "5px solid var(--main_color)" }}>
                        <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "var(--main_color)" }}>{Math.round(totalRevenue).toLocaleString()}</div>
                        <div className="stat-label" style={{ color: "#666", fontSize: "16px", marginTop: "5px" }}>Total Revenue (FCFA)</div>
                    </div>
                </div>
                
                <div className="section" style={{ background: "white", borderRadius: "12px", padding: "30px", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", marginBottom: "30px" }}>
                    <h2 style={{ fontSize: "24px", color: "var(--color_heading)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                        <i className="fa-solid fa-boxes-stacked"></i> Products in Stock
                    </h2>
                    <input 
                        type="text" 
                        placeholder="Search products by name..." 
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        style={{ padding: "10px 15px", border: "1px solid #dee2e6", borderRadius: "8px", marginBottom: "20px", width: "100%", maxWidth: "300px" }}
                    />
                    <div className="table-container" style={{ overflowX: "auto" }}>
                        <table className="admin-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                            <thead>
                                <tr style={{ background: "#f8f9fa" }}>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>ID</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Name</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Price (FCFA)</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Stock</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Category</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterProducts().map(product => (
                                    <tr key={product.id} style={{ borderBottom: "1px solid #dee2e6" }}>
                                        <td style={{ padding: "15px 12px" }}>{product.id}</td>
                                        <td style={{ padding: "15px 12px" }}>{product.name}</td>
                                        <td style={{ padding: "15px 12px" }}>{Math.round(product.price * 600).toLocaleString()}</td>
                                        <td style={{ padding: "15px 12px" }}>
                                            <span className={getStockClass(product.stock)} style={{ fontWeight: "bold" }}>{getStockText(product.stock)}</span>
                                        </td>
                                        <td style={{ padding: "15px 12px" }}>{product.category}</td>
                                        <td style={{ padding: "15px 12px" }}>
                                            <button onClick={() => editStock(product.id)} className="btn" style={{ padding: "5px 10px", fontSize: "12px", background: "var(--main_color)", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                                                <i className="fa-solid fa-edit"></i> Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div className="section" style={{ background: "white", borderRadius: "12px", padding: "30px", boxShadow: "0 3px 15px rgba(0,0,0,0.08)", marginBottom: "30px" }}>
                    <h2 style={{ fontSize: "24px", color: "var(--color_heading)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                        <i className="fa-solid fa-users"></i> Customers Who Have Ordered
                    </h2>
                    <input 
                        type="text" 
                        placeholder="Search customers by name/email..." 
                        value={customerSearch}
                        onChange={(e) => setCustomerSearch(e.target.value)}
                        style={{ padding: "10px 15px", border: "1px solid #dee2e6", borderRadius: "8px", marginBottom: "20px", width: "100%", maxWidth: "300px" }}
                    />
                    <div className="table-container" style={{ overflowX: "auto" }}>
                        <table className="admin-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                            <thead>
                                <tr style={{ background: "#f8f9fa" }}>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Name</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Email</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Address</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Phone</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Orders</th>
                                    <th style={{ padding: "15px 12px", textAlign: "left", borderBottom: "2px solid #dee2e6" }}>Total Spent (FCFA)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filterCustomers().map((customer, index) => (
                                    <tr key={index} style={{ borderBottom: "1px solid #dee2e6" }}>
                                        <td style={{ padding: "15px 12px" }}>{customer.name}</td>
                                        <td style={{ padding: "15px 12px" }}>{customer.email}</td>
                                        <td style={{ padding: "15px 12px" }}>{customer.address}</td>
                                        <td style={{ padding: "15px 12px" }}>{customer.phone}</td>
                                        <td style={{ padding: "15px 12px" }}>{customer.orderCount}</td>
                                        <td style={{ padding: "15px 12px", color: "var(--main_color)", fontWeight: "bold" }}>{Math.round(customer.totalSpent).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;