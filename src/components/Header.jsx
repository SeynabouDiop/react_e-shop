import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ toggleCart }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchCategory, setSearchCategory] = useState('All Categories');
    const { cartCount } = useCart();
    const { isLoggedIn, isAdmin, user, logout } = useAuth();
    const navigate = useNavigate();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleCategory = () => setIsCategoryOpen(!isCategoryOpen);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${encodeURIComponent(searchTerm)}&category=${encodeURIComponent(searchCategory)}`);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header>
            <div className="top-header">
                <div className="container">
                    <Link to="/" className="logo">
                        <img src="/img/logo.png" alt="Logo" />
                    </Link>

                    <form className="search_box" onSubmit={handleSearch}>
                        <div className="select_box">
                            <select 
                                value={searchCategory} 
                                onChange={(e) => setSearchCategory(e.target.value)}
                            >
                                <option value="All Categories">All Categories</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mobiles">Mobiles</option>
                                <option value="Appliances">Appliances</option>
                            </select>
                        </div>
                        <input 
                            type="text" 
                            placeholder="Search for Products" 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit">
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </button>
                    </form>

                    <div className="header_icons">
                        <div className="icons">
                            <Link to="#">
                                <i className="fa-regular fa-heart i"></i>
                                <span className="count count_favorite">0</span>
                            </Link>
                        </div>
                        <div onClick={toggleCart} className="icons">
                            <Link to="#">
                                <i className="fa-solid fa-cart-shopping i"></i>
                                <span className="count count_item_header">{cartCount}</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bottom_header">
                <div className="container">
                    <nav className="nav">
                        <span onClick={toggleMenu} className="open_menu">
                            <i className="fa-solid fa-bars i"></i>
                        </span>

                        <div className="category_nav">
                            <div onClick={toggleCategory} className="category_btn">
                                <i className="fa-solid fa-bars i"></i>
                                <p>Browse Category</p>
                                <i className="fa-solid fa-angle-down i"></i>
                            </div>
                            <div className={`category_nav_list ${isCategoryOpen ? 'active' : ''}`}>
                                <Link to="#">Top 10 Offers</Link>
                                <Link to="#">Electronics & Digits</Link>
                                <Link to="#">Phone & Tablet</Link>
                                <Link to="#">Fashion & Clothings</Link>
                                <Link to="#">Television & Monitor</Link>
                                <Link to="#">Jewelry & Watches</Link>
                                <Link to="#">Toys & Hobbies</Link>
                            </div>
                        </div>

                        <ul className={`nav_links ${isMenuOpen ? 'active' : ''}`}>
                            <span onClick={toggleMenu} className="close_menu">
                                <i className="fa-regular fa-circle-xmark"></i>
                            </span>
                            <li><NavLink to="/" end>Home</NavLink></li>
                            <li><NavLink to="/about">About</NavLink></li>
                            <li><NavLink to="/accessories">Accessories</NavLink></li>
                            <li><NavLink to="/blog">Blog</NavLink></li>
                            <li><NavLink to="/contact">Contact</NavLink></li>
                            {isLoggedIn && (
                                <li><NavLink to="/order-history">Order History</NavLink></li>
                            )}
                            {isAdmin && (
                                <li><NavLink to="/admin">Admin</NavLink></li>
                            )}
                        </ul>
                    </nav>

                    <div className="login_signup btns">
                        {isLoggedIn ? (
                            <>
                                <span className="btn user-profile">
                                    <i className="fa-solid fa-user"></i> {user?.name?.split(' ')[0]}
                                </span>
                                <button onClick={handleLogout} className="btn">
                                    Logout <i className="fa-solid fa-right-from-bracket"></i>
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn">
                                    Login <i className="fa-solid fa-right-to-bracket"></i>
                                </Link>
                                <Link to="/signup" className="btn">
                                    Signup <i className="fa-solid fa-user-plus"></i>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;