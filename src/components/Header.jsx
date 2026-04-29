import React, { useState, useEffect } from 'react';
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

    // ✅ FERMER LE MENU QUAND ON CLIQUE SUR UN LIEN
    const handleNavClick = () => {
        setIsMenuOpen(false);
        setIsCategoryOpen(false);
    };

    // ✅ FERMER LE MENU SI ON CLIQUE EN DEHORS
    useEffect(() => {
        const handleClickOutside = (e) => {
            const nav = document.querySelector('.nav_links');
            const openBtn = document.querySelector('.open_menu');
            const categoryNav = document.querySelector('.category_nav');
            
            if (isMenuOpen && nav && !nav.contains(e.target) && 
                openBtn && !openBtn.contains(e.target)) {
                setIsMenuOpen(false);
            }
            
            if (isCategoryOpen && categoryNav && !categoryNav.contains(e.target)) {
                setIsCategoryOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMenuOpen, isCategoryOpen]);

    // ✅ EMPÊCHER LE SCROLL QUAND LE MENU EST OUVERT
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${encodeURIComponent(searchTerm)}&category=${encodeURIComponent(searchCategory)}`);
            setSearchTerm(''); // Optionnel : vider la recherche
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
                    <Link to="/" className="logo" onClick={handleNavClick}>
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
                            <Link to="#" onClick={handleNavClick}>
                                <i className="fa-regular fa-heart i"></i>
                                <span className="count count_favorite">0</span>
                            </Link>
                        </div>
                        <div onClick={() => { toggleCart(); handleNavClick(); }} className="icons" style={{cursor: 'pointer'}}>
                            <i className="fa-solid fa-cart-shopping i"></i>
                            <span className="count count_item_header">{cartCount}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bottom_header">
                <div className="container">
                    <nav className="nav">
                        {/* ✅ Bouton menu avec gestion tactile améliorée */}
                        <span 
                            onClick={toggleMenu} 
                            className="open_menu"
                            role="button"
                            tabIndex="0"
                            onKeyDown={(e) => e.key === 'Enter' && toggleMenu()}
                        >
                            <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'} i`}></i>
                        </span>

                        <div className="category_nav">
                            <div onClick={toggleCategory} className="category_btn">
                                <i className="fa-solid fa-bars i"></i>
                                <p>Browse Category</p>
                                <i className={`fa-solid fa-angle-${isCategoryOpen ? 'up' : 'down'} i`}></i>
                            </div>
                            <div className={`category_nav_list ${isCategoryOpen ? 'active' : ''}`}>
                                <Link to="#" onClick={handleNavClick}>Top 10 Offers</Link>
                                <Link to="#" onClick={handleNavClick}>Electronics & Digits</Link>
                                <Link to="#" onClick={handleNavClick}>Phone & Tablet</Link>
                                <Link to="#" onClick={handleNavClick}>Fashion & Clothings</Link>
                                <Link to="#" onClick={handleNavClick}>Television & Monitor</Link>
                                <Link to="#" onClick={handleNavClick}>Jewelry & Watches</Link>
                                <Link to="#" onClick={handleNavClick}>Toys & Hobbies</Link>
                            </div>
                        </div>

                        {/* ✅ Menu avec overlay et bouton fermer */}
                        {isMenuOpen && (
                            <div 
                                className="menu-overlay"
                                onClick={() => setIsMenuOpen(false)}
                            ></div>
                        )}

                        <ul className={`nav_links ${isMenuOpen ? 'active' : ''}`}>
                            <span 
                                onClick={toggleMenu} 
                                className="close_menu"
                                role="button"
                                tabIndex="0"
                            >
                                <i className="fa-regular fa-circle-xmark"></i>
                            </span>
                            
                            <li><NavLink to="/" end onClick={handleNavClick}>Home</NavLink></li>
                            <li><NavLink to="/about" onClick={handleNavClick}>About</NavLink></li>
                            <li><NavLink to="/accessories" onClick={handleNavClick}>Accessories</NavLink></li>
                            <li><NavLink to="/blog" onClick={handleNavClick}>Blog</NavLink></li>
                            <li><NavLink to="/contact" onClick={handleNavClick}>Contact</NavLink></li>
                            {isLoggedIn && (
                                <li><NavLink to="/order-history" onClick={handleNavClick}>Order History</NavLink></li>
                            )}
                            {isAdmin && (
                                <li><NavLink to="/admin" onClick={handleNavClick}>Admin</NavLink></li>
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
                                <Link to="/login" className="btn" onClick={handleNavClick}>
                                    Login <i className="fa-solid fa-right-to-bracket"></i>
                                </Link>
                                <Link to="/signup" className="btn" onClick={handleNavClick}>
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
