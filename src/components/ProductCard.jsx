import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { addToCart, isInCart } = useCart();
    
    const percent_disc = product.old_price 
        ? Math.floor(((product.old_price - product.price) / product.old_price) * 100) 
        : null;
    
    const inCart = isInCart(product.id);
    
    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(product);
    };
    
    const handleViewDetail = () => {
        navigate(`/product/${product.id}`);
    };
    
    const generateStars = () => {
        const rating = product.rating || 4;
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars.push(<i key={i} className="fa-solid fa-star i"></i>);
            } else if (i - rating < 1 && i - rating > 0) {
                stars.push(<i key={i} className="fa-solid fa-star-half-alt i"></i>);
            } else {
                stars.push(<i key={i} className="fa-regular fa-star i"></i>);
            }
        }
        return stars;
    };
    
    return (
        <div className="swiper-slide product">
            {percent_disc && <div className="sale_present">-{percent_disc}%</div>}
            <div className="img_product" onClick={handleViewDetail}>
                <img src={product.img} alt={product.name} />
            </div>
            <div className="stars" onClick={handleViewDetail}>
                {generateStars()}
            </div>
            <p className="name_product" onClick={handleViewDetail}>
                <a href="#">{product.name}</a>
            </p>
            <div className="price" onClick={handleViewDetail}>
                <p><span>${product.price}</span></p>
                {product.old_price && <p className="old_price"><span>${product.old_price}</span></p>}
            </div>
            <div className="icons">
                <span 
                    className={`btn_add_cart ${inCart ? 'active' : ''}`}
                    onClick={handleAddToCart}
                >
                    <i className={`fa-solid ${inCart ? 'fa-check' : 'fa-cart-shopping'} i`}></i>
                    {inCart ? 'Added' : 'Add to cart'}
                </span>
                <span className="icon_product">
                    <i className="fa-regular fa-heart i"></i>
                </span>
            </div>
        </div>
    );
};

export default ProductCard;