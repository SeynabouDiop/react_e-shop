import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Slider from '../components/Slider';
import Banner4 from '../components/Banner4';
import ProductCard from '../components/ProductCard';
import 'swiper/css';
import 'swiper/css/navigation';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    
    useEffect(() => {
        fetchProducts();
    }, []);
    
    const fetchProducts = async () => {
        try {
            const response = await fetch('/src/assets/products.json');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const getHotDeals = () => products.filter(p => p.old_price);
    const getElectronics = () => products.filter(p => p.category === 'Electronics');
    const getAppliances = () => products.filter(p => p.category === 'Appliances');
    const getMobiles = () => products.filter(p => p.category === 'Mobiles');
    
    const ProductSlider = ({ title, products: productList }) => {
        if (productList.length === 0) return null;
        
        return (
            <div className="slider_products slide">
                <div className="container">
                    <div className="slide_product">
                        <div className="top_slide">
                            <h2><i className="fa-solid fa-tags"></i> {title}</h2>
                        </div>
                        <Swiper
                            modules={[Navigation, Autoplay]}
                            slidesPerView={5}
                            spaceBetween={20}
                            loop={true}
                            navigation={{
                                nextEl: ".swiper-button-next",
                                prevEl: ".swiper-button-prev",
                            }}
                            autoplay={{ delay: 3000, disableOnInteraction: false }}
                            breakpoints={{
                                320: { slidesPerView: 1, spaceBetween: 10 },
                                480: { slidesPerView: 2, spaceBetween: 15 },
                                640: { slidesPerView: 3, spaceBetween: 15 },
                                768: { slidesPerView: 3, spaceBetween: 20 },
                                992: { slidesPerView: 4, spaceBetween: 20 },
                                1200: { slidesPerView: 5, spaceBetween: 20 }
                            }}
                            className="mySwiper"
                        >
                            {productList.map(product => (
                                <SwiperSlide key={product.id}>
                                    <ProductCard product={product} />
                                </SwiperSlide>
                            ))}
                            <div className="swiper-button-next btn_Swip"></div>
                            <div className="swiper-button-prev btn_Swip"></div>
                        </Swiper>
                    </div>
                </div>
            </div>
        );
    };
    
    if (loading) {
        return (
            <div className="loading-spinner">
                <i className="fa-solid fa-spinner fa-spin"></i>
            </div>
        );
    }
    
    return (
        <>
            <Slider />
            <Banner4 />
            
            <ProductSlider title="Hot Deals" products={getHotDeals()} />
            
            <div className="banners">
                <div className="container">
                    <div className="banners_boxs banner_2_img">
                        <a href="#" className="box"><img src="/img/banners (1).png" alt="Banner" /></a>
                        <a href="#" className="box"><img src="/img/banners (2).png" alt="Banner" /></a>
                    </div>
                </div>
            </div>
            
            <ProductSlider title="Electronics" products={getElectronics()} />
            
            <div className="banners">
                <div className="container">
                    <div className="banners_boxs banner_2_img">
                        <a href="#" className="box"><img src="/img/banners (1).png" alt="Banner" /></a>
                        <a href="#" className="box"><img src="/img/banners (2).png" alt="Banner" /></a>
                    </div>
                </div>
            </div>
            
            <ProductSlider title="Appliances" products={getAppliances()} />
            <ProductSlider title="Mobiles" products={getMobiles()} />
        </>
    );
};

export default Home;