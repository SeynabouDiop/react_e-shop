import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';

const Accessories = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [activeCategory, setActiveCategory] = useState('all');
    const { addToCart, isInCart } = useCart();
    
    useEffect(() => {
        fetchProducts();
    }, []);
    
    const fetchProducts = async () => {
        try {
            const response = await fetch('/src/assets/products.json');
            const data = await response.json();
            setProducts(data);
            setFilteredProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };
    
    const categories = [
        { id: 'all', name: 'All Accessories' },
        { id: 'Electronics', name: 'Electronics' },
        { id: 'Mobiles', name: 'Mobiles' },
        { id: 'Appliances', name: 'Appliances' }
    ];
    
    const filterProducts = (category) => {
        setActiveCategory(category);
        if (category === 'all') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.category === category));
        }
    };
    
    const generateStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars.push(<i key={i} className="fa-solid fa-star"></i>);
            } else if (i - rating < 1 && i - rating > 0) {
                stars.push(<i key={i} className="fa-solid fa-star-half-alt"></i>);
            } else {
                stars.push(<i key={i} className="fa-regular fa-star"></i>);
            }
        }
        return stars;
    };
    
    const handleAddToCart = (product) => {
        addToCart(product);
    };
    
    return (
        <>
            <div className="page-header" style={{
                background: "linear-gradient(135deg, var(--main_color) 0%, var(--span_color) 100%)",
                color: "white",
                padding: "60px 0",
                textAlign: "center",
                marginBottom: "40px",
                borderRadius: "0 0 30px 30px"
            }}>
                <div className="container">
                    <h1 style={{ fontSize: "42px", marginBottom: "15px", color: "white" }}>Accessories</h1>
                    <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.9)" }}>Discover our collection of premium accessories</p>
                </div>
            </div>
            
            <div className="accessories-page" style={{ padding: "40px 0", background: "#f8f9fa" }}>
                <div className="container">
                    <div className="category-filter" style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "40px", flexWrap: "wrap" }}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                                onClick={() => filterProducts(cat.id)}
                                style={{
                                    padding: "12px 30px",
                                    border: "2px solid var(--main_color)",
                                    background: activeCategory === cat.id ? "var(--main_color)" : "transparent",
                                    color: activeCategory === cat.id ? "white" : "var(--main_color)",
                                    borderRadius: "50px",
                                    fontWeight: "600",
                                    cursor: "pointer",
                                    transition: "all 0.3s"
                                }}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                    
                    <div className="accessories-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "30px", marginBottom: "50px" }}>
                        {filteredProducts.map(product => {
                            const inCart = isInCart(product.id);
                            const discount = product.old_price ? Math.floor(((product.old_price - product.price) / product.old_price) * 100) : null;
                            
                            return (
                                <div key={product.id} className="accessory-card" style={{ background: "white", borderRadius: "15px", overflow: "hidden", boxShadow: "0 5px 20px rgba(0,0,0,0.05)", position: "relative" }}>
                                    {discount && (
                                        <div className="accessory-badge" style={{ position: "absolute", top: "15px", right: "15px", background: "#dc3545", color: "white", padding: "5px 15px", borderRadius: "50px", fontSize: "14px", fontWeight: "600", zIndex: 2 }}>-{discount}%</div>
                                    )}
                                    <div className="accessory-image" style={{ height: "200px", padding: "20px", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8f9fa" }}>
                                        <img src={product.img} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                                    </div>
                                    <div className="accessory-content" style={{ padding: "20px" }}>
                                        <div className="accessory-category" style={{ color: "var(--main_color)", fontSize: "14px", fontWeight: "600", marginBottom: "10px" }}>{product.category}</div>
                                        <h3 className="accessory-title" style={{ fontSize: "18px", color: "var(--color_heading)", marginBottom: "10px", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{product.name}</h3>
                                        <div className="accessory-rating" style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "10px" }}>
                                            {generateStars(product.rating || 4)}
                                            <span style={{ color: "#666", fontSize: "14px", marginLeft: "5px" }}>({Math.floor(Math.random() * 500) + 50})</span>
                                        </div>
                                        <div className="accessory-price" style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "15px" }}>
                                            <span className="current-price" style={{ fontSize: "20px", fontWeight: "bold", color: "var(--main_color)" }}>${product.price}</span>
                                            {product.old_price && <span className="old-price" style={{ fontSize: "16px", color: "#999", textDecoration: "line-through" }}>${product.old_price}</span>}
                                        </div>
                                        <div className="accessory-actions" style={{ display: "flex", gap: "10px" }}>
                                            <button
                                                className={`add-to-cart-btn ${inCart ? 'active' : ''}`}
                                                onClick={() => handleAddToCart(product)}
                                                style={{
                                                    flex: 1,
                                                    padding: "12px",
                                                    background: inCart ? "#28a745" : "var(--main_color)",
                                                    color: "white",
                                                    border: "none",
                                                    borderRadius: "8px",
                                                    fontWeight: "600",
                                                    cursor: "pointer",
                                                    transition: "all 0.3s",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    gap: "8px"
                                                }}
                                            >
                                                <i className={`fa-solid ${inCart ? 'fa-check' : 'fa-cart-shopping'}`}></i>
                                                {inCart ? 'Added' : 'Add to Cart'}
                                            </button>
                                            <button className="wishlist-btn" style={{ width: "45px", padding: "12px", background: "#f8f9fa", color: "#dc3545", border: "none", borderRadius: "8px", cursor: "pointer" }}>
                                                <i className="fa-regular fa-heart"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Accessories;