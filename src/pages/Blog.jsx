import React, { useState } from 'react';

const Blog = () => {
    const [searchTerm, setSearchTerm] = useState('');
    
    const blogPosts = [
        {
            id: 1,
            title: "The Ultimate Guide to Choosing the Perfect Smartphone",
            excerpt: "Looking for a new smartphone but overwhelmed by all the options? Our comprehensive guide will help you make the right choice...",
            image: "/img/banner (6).png",
            category: "Mobile Phones",
            author: "John Doe",
            date: "2025-02-15",
            comments: 24
        },
        {
            id: 2,
            title: "Top 10 Must-Have Tech Accessories in 2025",
            excerpt: "From wireless earbuds to smart watches, discover the essential tech accessories that will enhance your daily life...",
            image: "/img/banner (5).png",
            category: "Accessories",
            author: "Jane Smith",
            date: "2025-02-10",
            comments: 18
        },
        {
            id: 3,
            title: "How to Extend Your Laptop's Battery Life",
            excerpt: "Learn proven tips and tricks to maximize your laptop's battery life and keep it running longer throughout the day...",
            image: "/img/banner (7).png",
            category: "Electronics",
            author: "Mike Johnson",
            date: "2025-02-05",
            comments: 32
        },
        {
            id: 4,
            title: "Smart Home Appliances That Save You Money",
            excerpt: "Discover how modern smart appliances can help reduce your energy bills while making your life more convenient...",
            image: "/img/banner (4).png",
            category: "Appliances",
            author: "Sarah Wilson",
            date: "2025-01-28",
            comments: 15
        }
    ];
    
    const categories = [
        { name: "Electronics", count: 12 },
        { name: "Mobile Phones", count: 8 },
        { name: "Appliances", count: 6 },
        { name: "Accessories", count: 10 },
        { name: "Tech News", count: 15 },
        { name: "Buying Guides", count: 7 }
    ];
    
    const tags = ["Electronics", "Smartphones", "Laptops", "Reviews", "Deals", "Accessories", "How To", "Tips"];
    
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    };
    
    const handleSearch = (e) => {
        e.preventDefault();
        alert(`Searching for: ${searchTerm}`);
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
                    <h1 style={{ fontSize: "42px", marginBottom: "15px", color: "white" }}>Our Blog</h1>
                    <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.9)" }}>Latest news, tips, and insights from our team</p>
                </div>
            </div>
            
            <div className="blog-page" style={{ padding: "40px 0", background: "#f8f9fa" }}>
                <div className="container">
                    <div className="blog-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "40px" }}>
                        <div className="blog-posts" style={{ display: "grid", gap: "40px" }}>
                            {blogPosts.map(post => (
                                <article key={post.id} className="blog-post" style={{ background: "white", borderRadius: "15px", overflow: "hidden", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                    <div className="post-image" style={{ height: "300px", overflow: "hidden" }}>
                                        <img src={post.image} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }} />
                                    </div>
                                    <div className="post-content" style={{ padding: "30px" }}>
                                        <div className="post-meta" style={{ display: "flex", gap: "20px", marginBottom: "15px", color: "#666", fontSize: "14px" }}>
                                            <span><i className="fa-regular fa-user"></i> {post.author}</span>
                                            <span><i className="fa-regular fa-calendar"></i> {formatDate(post.date)}</span>
                                            <span><i className="fa-regular fa-comment"></i> {post.comments} comments</span>
                                        </div>
                                        <span className="post-category" style={{ display: "inline-block", padding: "5px 15px", background: "rgba(29, 76, 38, 0.1)", color: "var(--main_color)", borderRadius: "50px", fontSize: "14px", fontWeight: "600", marginBottom: "15px" }}>{post.category}</span>
                                        <h2 className="post-title" style={{ fontSize: "24px", color: "var(--color_heading)", marginBottom: "15px", lineHeight: "1.4" }}>
                                            <a href="#" style={{ color: "var(--color_heading)", textDecoration: "none" }}>{post.title}</a>
                                        </h2>
                                        <p className="post-excerpt" style={{ color: "#666", lineHeight: "1.8", marginBottom: "20px" }}>{post.excerpt}</p>
                                        <a href="#" className="read-more" style={{ display: "inline-flex", alignItems: "center", gap: "10px", color: "var(--main_color)", textDecoration: "none", fontWeight: "600" }}>
                                            Read More <i className="fa-solid fa-arrow-right"></i>
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                        
                        <div className="blog-sidebar" style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                            <div className="sidebar-widget" style={{ background: "white", borderRadius: "15px", padding: "30px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                <h3 className="widget-title" style={{ fontSize: "22px", color: "var(--color_heading)", marginBottom: "20px", position: "relative", paddingBottom: "10px" }}>Search</h3>
                                <form className="search-form" onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
                                    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search articles..." style={{ flex: 1, padding: "12px 15px", border: "2px solid #e1e1e1", borderRadius: "8px", fontSize: "16px" }} />
                                    <button type="submit" style={{ width: "50px", background: "var(--main_color)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}><i className="fa-solid fa-search"></i></button>
                                </form>
                            </div>
                            
                            <div className="sidebar-widget" style={{ background: "white", borderRadius: "15px", padding: "30px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                <h3 className="widget-title" style={{ fontSize: "22px", color: "var(--color_heading)", marginBottom: "20px", position: "relative", paddingBottom: "10px" }}>Categories</h3>
                                <ul className="categories-list" style={{ listStyle: "none" }}>
                                    {categories.map((cat, index) => (
                                        <li key={index} style={{ marginBottom: "10px" }}>
                                            <a href="#" style={{ display: "flex", justifyContent: "space-between", color: "#666", textDecoration: "none", padding: "10px 0", borderBottom: "1px solid #eee" }}>
                                                {cat.name} <span style={{ color: "#999" }}>{cat.count}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div className="sidebar-widget" style={{ background: "white", borderRadius: "15px", padding: "30px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                <h3 className="widget-title" style={{ fontSize: "22px", color: "var(--color_heading)", marginBottom: "20px", position: "relative", paddingBottom: "10px" }}>Recent Posts</h3>
                                <ul className="recent-posts-list" style={{ listStyle: "none" }}>
                                    {blogPosts.slice(0, 3).map(post => (
                                        <li key={post.id} className="recent-post" style={{ display: "flex", gap: "15px", marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #eee" }}>
                                            <div className="recent-post-image" style={{ width: "80px", height: "80px", borderRadius: "10px", overflow: "hidden" }}>
                                                <img src={post.image} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                            </div>
                                            <div className="recent-post-content">
                                                <h4 style={{ fontSize: "16px", marginBottom: "5px" }}><a href="#" style={{ color: "var(--color_heading)", textDecoration: "none" }}>{post.title}</a></h4>
                                                <div className="recent-post-date" style={{ color: "#999", fontSize: "14px" }}>
                                                    <i className="fa-regular fa-calendar"></i> {formatDate(post.date)}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div className="sidebar-widget" style={{ background: "white", borderRadius: "15px", padding: "30px", boxShadow: "0 5px 20px rgba(0,0,0,0.05)" }}>
                                <h3 className="widget-title" style={{ fontSize: "22px", color: "var(--color_heading)", marginBottom: "20px", position: "relative", paddingBottom: "10px" }}>Popular Tags</h3>
                                <div className="tags-cloud" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                                    {tags.map((tag, index) => (
                                        <a key={index} href="#" className="tag" style={{ padding: "8px 15px", background: "#f8f9fa", color: "#666", textDecoration: "none", borderRadius: "50px", fontSize: "14px" }}>{tag}</a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Blog;