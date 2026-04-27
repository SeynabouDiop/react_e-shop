import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [remember, setRemember] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };
    
    const validateForm = () => {
        const newErrors = {};
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        
        setLoading(true);
        try {
            const result = await login(formData.email, formData.password, remember);
            if (result.success) {
                navigate('/');
            }
        } catch (error) {
            setErrors({ general: error.message || 'Login failed' });
        } finally {
            setLoading(false);
        }
    };
    
    const socialLogin = (provider) => {
        alert(`Login with ${provider} - Coming soon!`);
    };
    
    return (
        <div className="auth-page" style={{ padding: "60px 0", minHeight: "calc(100vh - 350px)", display: "flex", alignItems: "center" }}>
            <div className="auth-container" style={{ maxWidth: "450px", margin: "0 auto", width: "90%" }}>
                <div className="auth-card" style={{ background: "white", padding: "40px", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
                    <div className="auth-header" style={{ textAlign: "center", marginBottom: "30px" }}>
                        <h2 style={{ fontSize: "32px", color: "var(--color_heading)", marginBottom: "10px" }}>Welcome Back</h2>
                        <p style={{ color: "#666", fontSize: "16px" }}>Please login to your account</p>
                    </div>
                    
                    {errors.general && (
                        <div className="error-message" style={{ background: "#f8d7da", color: "#721c24", padding: "10px", borderRadius: "5px", marginBottom: "20px", textAlign: "center" }}>
                            {errors.general}
                        </div>
                    )}
                    
                    <form className="auth-form" onSubmit={handleSubmit}>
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
                                placeholder="Enter your password"
                                style={{ width: "100%", padding: "15px", border: `2px solid ${errors.password ? '#dc3545' : '#e1e1e1'}`, fontSize: "16px", borderRadius: "8px" }}
                            />
                            {errors.password && <div className="error-message" style={{ color: "#dc3545", fontSize: "14px", marginTop: "5px" }}>{errors.password}</div>}
                        </div>
                        
                        <div className="form-options" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                            <label className="remember-me" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#666", cursor: "pointer" }}>
                                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ width: "18px", height: "18px", cursor: "pointer" }} /> Remember me
                            </label>
                            <Link to="#" className="forgot-password" style={{ color: "var(--main_color)", textDecoration: "none", fontWeight: "500" }}>Forgot Password?</Link>
                        </div>
                        
                        <button type="submit" className="btn-login" disabled={loading} style={{ width: "100%", padding: "15px", background: "var(--main_color)", color: "white", border: "none", fontSize: "18px", fontWeight: "600", cursor: "pointer", borderRadius: "8px", marginBottom: "20px" }}>
                            {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : <><i className="fa-solid fa-right-to-bracket"></i> Login</>}
                        </button>
                        
                        <div className="auth-divider" style={{ textAlign: "center", margin: "20px 0", position: "relative" }}>
                            <span style={{ background: "white", padding: "0 15px", color: "#666", fontSize: "14px" }}>OR</span>
                        </div>
                        
                        <div className="social-login" style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                            <button type="button" className="social-btn google" onClick={() => socialLogin('Google')} style={{ flex: 1, padding: "12px", border: "2px solid #e1e1e1", background: "white", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                                <i className="fa-brands fa-google"></i> Google
                            </button>
                            <button type="button" className="social-btn facebook" onClick={() => socialLogin('Facebook')} style={{ flex: 1, padding: "12px", border: "2px solid #e1e1e1", background: "white", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                                <i className="fa-brands fa-facebook-f"></i> Facebook
                            </button>
                        </div>
                        
                        <div className="auth-footer" style={{ textAlign: "center", marginTop: "20px", color: "#666" }}>
                            Don't have an account? <Link to="/signup" style={{ color: "var(--main_color)", textDecoration: "none", fontWeight: "600" }}>Sign up</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;