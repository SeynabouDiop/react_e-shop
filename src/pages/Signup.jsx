import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [terms, setTerms] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState({ strength: 0, text: '' });
    
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
        if (e.target.name === 'password') {
            checkPasswordStrength(e.target.value);
        }
    };
    
    const checkPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength += 25;
        if (password.match(/[a-z]+/)) strength += 25;
        if (password.match(/[A-Z]+/)) strength += 25;
        if (password.match(/[0-9]+/) || password.match(/[$@#&!]+/)) strength += 25;
        
        let text = '';
        if (strength <= 25) text = 'Weak password';
        else if (strength <= 50) text = 'Medium password';
        else if (strength <= 75) text = 'Strong password';
        else text = 'Very strong password';
        
        setPasswordStrength({ strength, text });
    };
    
    const validateForm = () => {
        const newErrors = {};
        if (!formData.fullname.trim()) {
            newErrors.fullname = 'Full name is required';
        }
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (!terms) {
            newErrors.terms = 'You must accept the terms and conditions';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        
        setLoading(true);
        try {
            await signup(formData.fullname, formData.email, formData.password);
            navigate('/');
        } catch (error) {
            setErrors({ general: error.message || 'Signup failed' });
        } finally {
            setLoading(false);
        }
    };
    
    const socialSignup = (provider) => {
        alert(`Sign up with ${provider} - Coming soon!`);
    };
    
    return (
        <div className="auth-page" style={{ padding: "60px 0", minHeight: "calc(100vh - 350px)", display: "flex", alignItems: "center" }}>
            <div className="auth-container" style={{ maxWidth: "500px", margin: "0 auto", width: "90%" }}>
                <div className="auth-card" style={{ background: "white", padding: "40px", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
                    <div className="auth-header" style={{ textAlign: "center", marginBottom: "30px" }}>
                        <h2 style={{ fontSize: "32px", color: "var(--color_heading)", marginBottom: "10px" }}>Create Account</h2>
                        <p style={{ color: "#666", fontSize: "16px" }}>Join us and start shopping</p>
                    </div>
                    
                    {errors.general && (
                        <div className="error-message" style={{ background: "#f8d7da", color: "#721c24", padding: "10px", borderRadius: "5px", marginBottom: "20px", textAlign: "center" }}>
                            {errors.general}
                        </div>
                    )}
                    
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Full Name</label>
                            <input
                                type="text"
                                name="fullname"
                                value={formData.fullname}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                style={{ width: "100%", padding: "15px", border: `2px solid ${errors.fullname ? '#dc3545' : '#e1e1e1'}`, fontSize: "16px", borderRadius: "8px" }}
                            />
                            {errors.fullname && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.fullname}</div>}
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                style={{ width: "100%", padding: "15px", border: `2px solid ${errors.email ? '#dc3545' : '#e1e1e1'}`, fontSize: "16px", borderRadius: "8px" }}
                            />
                            {errors.email && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.email}</div>}
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                style={{ width: "100%", padding: "15px", border: `2px solid ${errors.password ? '#dc3545' : '#e1e1e1'}`, fontSize: "16px", borderRadius: "8px" }}
                            />
                            {passwordStrength.text && (
                                <div className="password-strength-text" style={{ fontSize: "12px", marginTop: "5px", color: passwordStrength.strength <= 25 ? "#dc3545" : passwordStrength.strength <= 50 ? "#ffc107" : "#28a745" }}>
                                    {passwordStrength.text}
                                </div>
                            )}
                            {errors.password && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.password}</div>}
                        </div>
                        
                        <div className="form-group" style={{ marginBottom: "20px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "var(--color_heading)" }}>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                style={{ width: "100%", padding: "15px", border: `2px solid ${errors.confirmPassword ? '#dc3545' : '#e1e1e1'}`, fontSize: "16px", borderRadius: "8px" }}
                            />
                            {errors.confirmPassword && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.confirmPassword}</div>}
                        </div>
                        
                        <div className="terms-checkbox" style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "20px" }}>
                            <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} style={{ width: "18px", height: "18px", marginTop: "2px", cursor: "pointer" }} />
                            <label style={{ color: "#666", fontSize: "14px", cursor: "pointer" }}>
                                I agree to the <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link>
                            </label>
                        </div>
                        {errors.terms && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "-10px", marginBottom: "10px" }}>{errors.terms}</div>}
                        
                        <button type="submit" className="btn-signup" disabled={loading} style={{ width: "100%", padding: "15px", background: "var(--main_color)", color: "white", border: "none", fontSize: "18px", fontWeight: "600", cursor: "pointer", borderRadius: "8px", marginBottom: "20px" }}>
                            {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-user-plus"></i> Create Account</>}
                        </button>
                        
                        <div className="auth-divider" style={{ textAlign: "center", margin: "20px 0", position: "relative" }}>
                            <span style={{ background: "white", padding: "0 15px", color: "#666", fontSize: "14px" }}>OR</span>
                        </div>
                        
                        <div className="social-signup" style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                            <button type="button" className="social-btn google" onClick={() => socialSignup('Google')} style={{ flex: 1, padding: "12px", border: "2px solid #e1e1e1", background: "white", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                                <i className="fa-brands fa-google"></i> Google
                            </button>
                            <button type="button" className="social-btn facebook" onClick={() => socialSignup('Facebook')} style={{ flex: 1, padding: "12px", border: "2px solid #e1e1e1", background: "white", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                                <i className="fa-brands fa-facebook-f"></i> Facebook
                            </button>
                        </div>
                        
                        <div className="auth-footer" style={{ textAlign: "center", marginTop: "20px", color: "#666" }}>
                            Already have an account? <Link to="/login" style={{ color: "var(--main_color)", textDecoration: "none", fontWeight: "600" }}>Login</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;