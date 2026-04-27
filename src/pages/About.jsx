import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    const stats = [
        { icon: "fa-users", number: "50K+", label: "Happy Customers" },
        { icon: "fa-box", number: "100K+", label: "Products Sold" },
        { icon: "fa-truck", number: "24/7", label: "Fast Delivery" },
        { icon: "fa-headset", number: "24/7", label: "Customer Support" }
    ];
    
    const values = [
        { icon: "fa-star", title: "Quality First", description: "We never compromise on quality. Every product in our catalog is carefully selected to ensure it meets our high standards." },
        { icon: "fa-handshake", title: "Trust & Transparency", description: "We believe in honest business practices. No hidden fees, no misleading information - just straightforward shopping." },
        { icon: "fa-heart", title: "Customer First", description: "Your satisfaction is our top priority. We go above and beyond to ensure you have the best shopping experience." }
    ];
    
    const team = [
        { name: "John Doe", position: "CEO & Founder", img: "https://randomuser.me/api/portraits/men/1.jpg" },
        { name: "Jane Smith", position: "Operations Manager", img: "https://randomuser.me/api/portraits/women/2.jpg" },
        { name: "Mike Johnson", position: "Tech Lead", img: "https://randomuser.me/api/portraits/men/3.jpg" },
        { name: "Sarah Wilson", position: "Customer Support", img: "https://randomuser.me/api/portraits/women/4.jpg" }
    ];
    
    const testimonials = [
        { text: "Best online shopping experience I've ever had. The product quality is excellent and delivery was super fast!", name: "Robert Brown", img: "https://randomuser.me/api/portraits/men/5.jpg" },
        { text: "Great customer service! They helped me choose the perfect product and answered all my questions.", name: "Emily Davis", img: "https://randomuser.me/api/portraits/women/6.jpg" },
        { text: "The prices are unbeatable and the quality is top-notch. I'm a customer for life!", name: "David Miller", img: "https://randomuser.me/api/portraits/men/7.jpg" }
    ];
    
    return (
        <>
            <div className="about-hero" style={{
                background: "linear-gradient(135deg, var(--main_color) 0%, var(--span_color) 100%)",
                color: "white",
                padding: "80px 0",
                textAlign: "center",
                marginBottom: "60px",
                borderRadius: "0 0 50px 50px"
            }}>
                <div className="container">
                    <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "white" }}>About E-Commerce</h1>
                    <p style={{ fontSize: "20px", maxWidth: "800px", margin: "0 auto", color: "rgba(255,255,255,0.9)" }}>Your trusted partner for quality electronics and appliances since 2020</p>
                </div>
            </div>
            
            <div className="about-page" style={{ padding: "60px 0", background: "#f8f9fa" }}>
                <div className="container">
                    <div className="about-section" style={{ background: "white", borderRadius: "20px", padding: "40px", marginBottom: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                        <h2 style={{ fontSize: "32px", marginBottom: "20px", position: "relative", paddingBottom: "15px" }}>Our Story</h2>
                        <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555", marginBottom: "20px" }}>Founded in 2020, E-Commerce started as a small online store with a big vision: to make quality electronics and appliances accessible to everyone. What began as a passion project has grown into one of the most trusted online retailers in the region.</p>
                        <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555", marginBottom: "20px" }}>Our journey has been driven by a simple belief: shopping for electronics should be easy, enjoyable, and trustworthy. We've worked tirelessly to build a platform that offers not just great products, but an exceptional shopping experience from start to finish.</p>
                        <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>Today, we're proud to serve thousands of satisfied customers, offering a carefully curated selection of products from the world's leading brands. But our mission remains the same - to provide you with the best products at the best prices, backed by outstanding customer service.</p>
                    </div>
                    
                    <div className="stats-container" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "30px", margin: "60px 0" }}>
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-item" style={{ textAlign: "center", padding: "30px", background: "white", borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                <div className="stat-icon" style={{ width: "80px", height: "80px", background: "rgba(29, 76, 38, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "32px", color: "var(--main_color)" }}>
                                    <i className={`fa-solid ${stat.icon}`}></i>
                                </div>
                                <div className="stat-number" style={{ fontSize: "36px", fontWeight: "bold", color: "var(--color_heading)", marginBottom: "10px" }}>{stat.number}</div>
                                <div className="stat-label" style={{ fontSize: "18px", color: "#666" }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="about-section" style={{ background: "white", borderRadius: "20px", padding: "40px", marginBottom: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                        <h2 style={{ fontSize: "32px", marginBottom: "20px", position: "relative", paddingBottom: "15px" }}>Our Values</h2>
                        <div className="values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px", marginTop: "40px" }}>
                            {values.map((value, index) => (
                                <div key={index} className="value-item" style={{ textAlign: "center", padding: "30px", background: "white", borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                    <div className="value-icon" style={{ width: "70px", height: "70px", background: "rgba(29, 76, 38, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "28px", color: "var(--main_color)" }}>
                                        <i className={`fa-solid ${value.icon}`}></i>
                                    </div>
                                    <h3 className="value-title" style={{ fontSize: "22px", color: "var(--color_heading)", marginBottom: "15px" }}>{value.title}</h3>
                                    <p className="value-description" style={{ color: "#666", lineHeight: "1.6" }}>{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="about-section" style={{ background: "white", borderRadius: "20px", padding: "40px", marginBottom: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                        <h2 style={{ fontSize: "32px", marginBottom: "20px", position: "relative", paddingBottom: "15px" }}>Meet Our Team</h2>
                        <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "30px", marginTop: "40px" }}>
                            {team.map((member, index) => (
                                <div key={index} className="team-member" style={{ textAlign: "center", background: "white", borderRadius: "15px", padding: "30px 20px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                    <div className="member-image" style={{ width: "150px", height: "150px", borderRadius: "50%", margin: "0 auto 20px", overflow: "hidden", border: "4px solid var(--main_color)", padding: "5px" }}>
                                        <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
                                    </div>
                                    <h3 className="member-name" style={{ fontSize: "22px", color: "var(--color_heading)", marginBottom: "5px" }}>{member.name}</h3>
                                    <p className="member-position" style={{ color: "var(--main_color)", fontWeight: "600", marginBottom: "15px" }}>{member.position}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="about-section" style={{ background: "white", borderRadius: "20px", padding: "40px", marginBottom: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                        <h2 style={{ fontSize: "32px", marginBottom: "20px", position: "relative", paddingBottom: "15px" }}>What Our Customers Say</h2>
                        <div className="testimonials-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px", marginTop: "40px" }}>
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="testimonial-item" style={{ background: "white", borderRadius: "15px", padding: "30px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                    <p className="testimonial-text" style={{ fontSize: "16px", lineHeight: "1.8", color: "#555", marginBottom: "20px", fontStyle: "italic" }}>"{testimonial.text}"</p>
                                    <div className="testimonial-author" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                                        <div className="author-image" style={{ width: "60px", height: "60px", borderRadius: "50%", overflow: "hidden" }}>
                                            <img src={testimonial.img} alt={testimonial.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                        </div>
                                        <div className="author-info">
                                            <h4 style={{ fontSize: "18px", color: "var(--color_heading)", marginBottom: "5px" }}>{testimonial.name}</h4>
                                            <p style={{ color: "#666", fontSize: "14px" }}>Verified Buyer</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="cta-section" style={{ background: "linear-gradient(135deg, var(--main_color) 0%, var(--span_color) 100%)", color: "white", padding: "80px 0", textAlign: "center", borderRadius: "50px", marginTop: "60px" }}>
                        <h2 style={{ fontSize: "36px", color: "white", marginBottom: "20px" }}>Ready to Start Shopping?</h2>
                        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.9)", marginBottom: "30px" }}>Browse our collection of high-quality products and find exactly what you need</p>
                        <Link to="/" className="cta-button" style={{ display: "inline-block", padding: "15px 40px", background: "white", color: "var(--main_color)", textDecoration: "none", borderRadius: "50px", fontWeight: "600", fontSize: "18px" }}>Shop Now</Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default About;