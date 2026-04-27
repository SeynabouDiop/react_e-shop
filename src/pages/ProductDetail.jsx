import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart, isInCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState('');
    
    useEffect(() => {
        fetchProduct();
    }, [id]);
    
    const fetchProduct = async () => {
        try {
            const response = await fetch('/src/assets/products.json');
            const data = await response.json();
            const found = data.find(p => p.id === parseInt(id));
            if (found) {
                setProduct(found);
                setMainImage(found.img);
            } else {
                navigate('/');
            }
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleQuantityChange = (change) => {
        setQuantity(Math.max(1, quantity + change));
    };
    
    const handleAddToCart = () => {
        addToCart(product, quantity);
    };
    
    const changeImage = (img) => {
        setMainImage(img);
    };
    
    const generateStars = () => {
        const rating = product?.rating || 4;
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
    
    if (loading) {
        return (
            <div className="loading-spinner" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "200px" }}>
                <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: "48px", color: "var(--main_color)" }}></i>
            </div>
        );
    }
    
    if (!product) return null;
    
    const inCart = isInCart(product.id);
    const percent_disc = product.old_price ? Math.floor(((product.old_price - product.price) / product.old_price) * 100) : null;
    
    return (
        <div className="product-detail-page" style={{ padding: "40px 0", background: "#f8f9fa" }}>
            <div className="container">
                <div className="product-detail-container" style={{ background: "white", borderRadius: "20px", padding: "40px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)", display: "flex", gap: "50px", flexWrap: "wrap" }}>
                    <div className="product-gallery" style={{ flex: 1, minWidth: "300px" }}>
                        <div className="main-image" style={{ width: "100%", height: "400px", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8f9fa", borderRadius: "15px", padding: "30px", marginBottom: "20px" }}>
                            <img src={mainImage} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }} />
                        </div>
                        <div className="thumbnail-list" style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
                            <div className={`thumbnail ${mainImage === product.img ? 'active' : ''}`} onClick={() => changeImage(product.img)} style={{ width: "80px", height: "80px", border: `2px solid ${mainImage === product.img ? 'var(--main_color)' : '#dee2e6'}`, borderRadius: "10px", padding: "10px", cursor: "pointer", background: "white" }}>
                                <img src={product.img} alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                            </div>
                            <div className="thumbnail" onClick={() => changeImage('/img/img7.png')} style={{ width: "80px", height: "80px", border: "2px solid #dee2e6", borderRadius: "10px", padding: "10px", cursor: "pointer", background: "white" }}>
                                <img src="/img/img7.png" alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                            </div>
                            <div className="thumbnail" onClick={() => changeImage('/img/img6.png')} style={{ width: "80px", height: "80px", border: "2px solid #dee2e6", borderRadius: "10px", padding: "10px", cursor: "pointer", background: "white" }}>
                                <img src="/img/img6.png" alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                            </div>
                        </div>
                    </div>
                    
                    <div className="product-info" style={{ flex: 1, minWidth: "300px" }}>
                        <h1 style={{ fontSize: "32px", color: "var(--color_heading)", marginBottom: "15px" }}>{product.name}</h1>
                        
                        <div className="product-availability" style={{ marginBottom: "20px" }}>
                            <span className="in-stock" style={{ color: "#28a745", fontWeight: "600", background: "#d4edda", padding: "5px 15px", borderRadius: "50px", display: "inline-block" }}>
                                <i className="fa-regular fa-circle-check"></i> In Stock
                            </span>
                        </div>
                        
                        <div className="product-rating" style={{ marginBottom: "20px", display: "flex", alignItems: "center", gap: "15px" }}>
                            <div className="stars" style={{ color: "#ffc107", fontSize: "18px" }}>{generateStars()}</div>
                            <span className="reviews-count" style={{ color: "#6c757d" }}>({Math.floor(Math.random() * 500) + 50} reviews)</span>
                        </div>
                        
                        <div className="product-price" style={{ marginBottom: "30px", display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
                            <span className="current-price" style={{ fontSize: "36px", fontWeight: "bold", color: "var(--main_color)" }}>${product.price}</span>
                            {product.old_price && <span className="old-price" style={{ fontSize: "24px", color: "#6c757d", textDecoration: "line-through" }}>${product.old_price}</span>}
                            {percent_disc && <span className="discount-badge" style={{ background: "#dc3545", color: "white", padding: "5px 10px", borderRadius: "5px" }}>-{percent_disc}%</span>}
                        </div>
                        
                        <div className="product-meta" style={{ marginBottom: "30px", padding: "20px 0", borderTop: "1px solid #dee2e6", borderBottom: "1px solid #dee2e6" }}>
                            <div className="meta-item" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px", flexWrap: "wrap" }}>
                                <strong style={{ minWidth: "100px", color: "var(--color_heading)" }}>Category:</strong>
                                <div className="tags" style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                                    <span className="tag" style={{ background: "#f8f9fa", color: "var(--color_heading)", padding: "5px 15px", borderRadius: "50px", fontSize: "14px" }}>{product.category}</span>
                                </div>
                            </div>
                            <div className="meta-item" style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                                <strong style={{ minWidth: "100px", color: "var(--color_heading)" }}>Share:</strong>
                                <div className="share-icons" style={{ display: "flex", gap: "15px" }}>
                                    <a href="#" className="share-icon" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#f8f9fa", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)" }}><i className="fa-brands fa-facebook-f"></i></a>
                                    <a href="#" className="share-icon" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#f8f9fa", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)" }}><i className="fa-brands fa-twitter"></i></a>
                                    <a href="#" className="share-icon" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#f8f9fa", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)" }}><i className="fa-brands fa-instagram"></i></a>
                                </div>
                            </div>
                        </div>
                        
                        <div className="product-actions" style={{ display: "flex", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
                            <div className="quantity-selector" style={{ display: "flex", alignItems: "center", border: "1px solid #dee2e6", borderRadius: "8px", overflow: "hidden" }}>
                                <button onClick={() => handleQuantityChange(-1)} style={{ width: "45px", height: "50px", background: "white", border: "none", cursor: "pointer", fontSize: "20px", fontWeight: "bold" }}>-</button>
                                <span style={{ width: "60px", textAlign: "center", fontSize: "18px", fontWeight: "bold" }}>{quantity}</span>
                                <button onClick={() => handleQuantityChange(1)} style={{ width: "45px", height: "50px", background: "white", border: "none", cursor: "pointer", fontSize: "20px", fontWeight: "bold" }}>+</button>
                            </div>
                            <button className="add-to-cart-btn" onClick={handleAddToCart} disabled={inCart} style={{ flex: 1, minWidth: "200px", height: "50px", background: inCart ? "#28a745" : "var(--main_color)", color: "white", border: "none", borderRadius: "8px", fontSize: "18px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                                <i className={`fa-solid ${inCart ? 'fa-check' : 'fa-cart-shopping'}`}></i>
                                {inCart ? 'Added to Cart' : 'Add to Cart'}
                            </button>
                            <button className="wishlist-btn" style={{ width: "50px", height: "50px", border: "1px solid #dee2e6", borderRadius: "8px", background: "white", color: "#dc3545", fontSize: "20px", cursor: "pointer" }}>
                                <i className="fa-regular fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;