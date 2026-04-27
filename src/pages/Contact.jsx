import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };
    
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };
    
    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!isValidEmail(formData.email)) newErrors.email = 'Please enter a valid email';
        if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        
        setSubmitting(true);
        setTimeout(() => {
            setSubmitting(false);
            setSuccess(true);
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
            setTimeout(() => setSuccess(false), 5000);
        }, 1500);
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
                    <h1 style={{ fontSize: "42px", marginBottom: "15px", color: "white" }}>Contact Us</h1>
                    <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.9)" }}>Get in touch with our team - we're here to help</p>
                </div>
            </div>
            
            <div className="contact-page" style={{ padding: "60px 0", background: "#f8f9fa" }}>
                <div className="container">
                    <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "40px" }}>
                        <div className="contact-info" style={{ background: "white", borderRadius: "20px", padding: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                            <div className="info-item" style={{ display: "flex", gap: "20px", marginBottom: "30px", paddingBottom: "30px", borderBottom: "1px solid #eee" }}>
                                <div className="info-icon" style={{ width: "60px", height: "60px", background: "rgba(29, 76, 38, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: "var(--main_color)" }}>
                                    <i className="fa-solid fa-location-dot"></i>
                                </div>
                                <div className="info-content">
                                    <h3 style={{ fontSize: "20px", color: "var(--color_heading)", marginBottom: "10px" }}>Visit Us</h3>
                                    <p style={{ color: "#666", lineHeight: "1.8" }}>123 Business Avenue<br />Tech District, City 12345<br />United States</p>
                                </div>
                            </div>
                            <div className="info-item" style={{ display: "flex", gap: "20px", marginBottom: "30px", paddingBottom: "30px", borderBottom: "1px solid #eee" }}>
                                <div className="info-icon" style={{ width: "60px", height: "60px", background: "rgba(29, 76, 38, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: "var(--main_color)" }}>
                                    <i className="fa-solid fa-phone"></i>
                                </div>
                                <div className="info-content">
                                    <h3 style={{ fontSize: "20px", color: "var(--color_heading)", marginBottom: "10px" }}>Call Us</h3>
                                    <p><a href="tel:+1234567890" style={{ color: "var(--main_color)", textDecoration: "none" }}>+1 (234) 567-890</a></p>
                                    <p><a href="tel:+1987654321" style={{ color: "var(--main_color)", textDecoration: "none" }}>+1 (987) 654-321</a></p>
                                    <p style={{ color: "#666" }}>Mon-Fri, 9am-6pm</p>
                                </div>
                            </div>
                            <div className="info-item" style={{ display: "flex", gap: "20px" }}>
                                <div className="info-icon" style={{ width: "60px", height: "60px", background: "rgba(29, 76, 38, 0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", color: "var(--main_color)" }}>
                                    <i className="fa-solid fa-envelope"></i>
                                </div>
                                <div className="info-content">
                                    <h3 style={{ fontSize: "20px", color: "var(--color_heading)", marginBottom: "10px" }}>Email Us</h3>
                                    <p><a href="mailto:support@ecommerce.com" style={{ color: "var(--main_color)", textDecoration: "none" }}>support@ecommerce.com</a></p>
                                    <p><a href="mailto:sales@ecommerce.com" style={{ color: "var(--main_color)", textDecoration: "none" }}>sales@ecommerce.com</a></p>
                                    <p style={{ color: "#666" }}>24/7 Support Available</p>
                                </div>
                            </div>
                            <div className="social-links" style={{ display: "flex", gap: "15px", marginTop: "30px" }}>
                                <a href="#" className="social-link" style={{ width: "45px", height: "45px", background: "#f8f9fa", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)", fontSize: "20px" }}><i className="fa-brands fa-facebook-f"></i></a>
                                <a href="#" className="social-link" style={{ width: "45px", height: "45px", background: "#f8f9fa", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)", fontSize: "20px" }}><i className="fa-brands fa-twitter"></i></a>
                                <a href="#" className="social-link" style={{ width: "45px", height: "45px", background: "#f8f9fa", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)", fontSize: "20px" }}><i className="fa-brands fa-instagram"></i></a>
                                <a href="#" className="social-link" style={{ width: "45px", height: "45px", background: "#f8f9fa", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color_heading)", fontSize: "20px" }}><i className="fa-brands fa-linkedin-in"></i></a>
                            </div>
                        </div>
                        
                        <div className="contact-form-container" style={{ background: "white", borderRadius: "20px", padding: "40px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
                            <h2 className="form-title" style={{ fontSize: "28px", color: "var(--color_heading)", marginBottom: "10px" }}>Send us a Message</h2>
                            <p className="form-subtitle" style={{ color: "#666", marginBottom: "30px" }}>We'll get back to you as soon as possible</p>
                            
                            {success && (
                                <div className="success-message" style={{ background: "#d4edda", color: "#155724", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
                                    <i className="fa-solid fa-check-circle"></i> Thank you for your message! We'll contact you soon.
                                </div>
                            )}
                            
                            <form className="contact-form" onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
                                <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                                    <div className="form-group">
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>First Name *</label>
                                        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} style={{ width: "100%", padding: "12px 15px", border: `2px solid ${errors.firstName ? '#dc3545' : '#e1e1e1'}`, borderRadius: "8px", fontSize: "16px" }} />
                                        {errors.firstName && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.firstName}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Last Name *</label>
                                        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} style={{ width: "100%", padding: "12px 15px", border: `2px solid ${errors.lastName ? '#dc3545' : '#e1e1e1'}`, borderRadius: "8px", fontSize: "16px" }} />
                                        {errors.lastName && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.lastName}</div>}
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Email Address *</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: "100%", padding: "12px 15px", border: `2px solid ${errors.email ? '#dc3545' : '#e1e1e1'}`, borderRadius: "8px", fontSize: "16px" }} />
                                    {errors.email && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.email}</div>}
                                </div>
                                <div className="form-group">
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Phone Number</label>
                                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} style={{ width: "100%", padding: "12px 15px", border: "2px solid #e1e1e1", borderRadius: "8px", fontSize: "16px" }} />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Subject *</label>
                                    <input type="text" name="subject" value={formData.subject} onChange={handleChange} style={{ width: "100%", padding: "12px 15px", border: `2px solid ${errors.subject ? '#dc3545' : '#e1e1e1'}`, borderRadius: "8px", fontSize: "16px" }} />
                                    {errors.subject && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.subject}</div>}
                                </div>
                                <div className="form-group">
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Message *</label>
                                    <textarea name="message" rows="6" value={formData.message} onChange={handleChange} style={{ width: "100%", padding: "12px 15px", border: `2px solid ${errors.message ? '#dc3545' : '#e1e1e1'}`, borderRadius: "8px", fontSize: "16px", resize: "vertical" }}></textarea>
                                    {errors.message && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.message}</div>}
                                </div>
                                <button type="submit" className="submit-btn" disabled={submitting} style={{ padding: "15px 30px", background: "var(--main_color)", color: "white", border: "none", borderRadius: "8px", fontSize: "18px", fontWeight: "600", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", width: "fit-content" }}>
                                    {submitting ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-paper-plane"></i> Send Message</>}
                                </button>
                            </form>
                        </div>
                    </div>
                    
                    <div className="map-container" style={{ marginTop: "60px", borderRadius: "20px", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-73.98510768458414!3d40.75889697932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" width="100%" height="450" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Contact;