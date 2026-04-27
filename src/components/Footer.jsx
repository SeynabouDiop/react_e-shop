import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="big_row">
                    <img src="/img/logo.png" alt="Logo" className="logo_footer" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id doloremque recusandae omnis.</p>
                    <div className="icons_footer">
                        <Link to="#"><i className="fa-solid fa-phone"></i></Link>
                        <Link to="#"><i className="fa-brands fa-facebook"></i></Link>
                        <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
                        <Link to="#"><i className="fa-brands fa-x-twitter"></i></Link>
                    </div>
                </div>
                <div className="row">
                    <h4>Find It Fast</h4>
                    <div className="links">
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Laptops & Computers</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Smart Phones & Tablets</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> TV & Audio</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Appliances</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Jewelry & Watches</Link>
                    </div>
                </div>
                <div className="row">
                    <h4>Quick Link</h4>
                    <div className="links">
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Your Account</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Returns & Exchanges</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Shipping & Delivery</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Estimated Delivery Time</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Purchase History</Link>
                    </div>
                </div>
                <div className="row">
                    <h4>Service Us</h4>
                    <div className="links">
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Customer Service</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Help Center</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> FAQ</Link>
                        <Link to="/contact"><i className="fa-solid fa-caret-right i"></i> Contact Us</Link>
                        <Link to="#"><i className="fa-solid fa-caret-right i"></i> Live Chat</Link>
                    </div>
                </div>
            </div>
            <div className="bottom_footer">
                <div className="container">
                    <p>&copy; 2025 <span>MSD</span> All Rights Reserved.</p>
                    <div className="payment_img">
                        <img src="/img/paiements.png" alt="Payment Methods" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;