import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const CartSidebar = ({ isOpen, toggleCart }) => {
    const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

    return (
        <div className={`cart ${isOpen ? 'active' : ''}`}>
            <div className="top_cart">
                <h3>Cart Item : <span className="count_item_cart">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></h3>
                <span onClick={toggleCart} className="close_cart">
                    <i className="fa-regular fa-circle-xmark"></i>
                </span>
            </div>
            <div className="items_in_cart" id="cart_items">
                {cart.length === 0 ? (
                    <p className="empty-cart">Your cart is empty</p>
                ) : (
                    cart.map((item) => (
                        <div className="item_cart" key={item.id}>
                            <img src={item.img} alt={item.name} />
                            <div className="content">
                                <h4>{item.name}</h4>
                                <p className="price_cart">${item.price}</p>
                                <div className="quantity_control">
                                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                    <span className="quantity">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                </div>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="delete_item">
                                <i className="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    ))
                )}
            </div>
            <div className="bottom_cart">
                <div className="total">
                    <p>Subtotal:</p>
                    <p className="price_cart_toral">${cartTotal.toFixed(2)}</p>
                </div>
                <div className="button_cart">
                    <Link to="/cart" className="btn_cart btn" onClick={toggleCart}>Checkout</Link>
                    <span onClick={toggleCart} className="btn_cart trans_bg btn">Shop More</span>
                </div>
            </div>
        </div>
    );
};

export default CartSidebar;