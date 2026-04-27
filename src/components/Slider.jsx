import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Slider = () => {
    const banners = [
        { img: '/img/banner (6).png', alt: 'Banner 1' },
        { img: '/img/banner (5).png', alt: 'Banner 2' },
        { img: '/img/banner (7).png', alt: 'Banner 3' },
        { img: '/img/banner (4).png', alt: 'Banner 4' }
    ];
    
    return (
        <div className="slider">
            <div className="container">
                <div className="slide_swp">
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        pagination={{ dynamicBullets: true, clickable: true }}
                        autoplay={{ delay: 2500, disableOnInteraction: false }}
                        loop={true}
                    >
                        {banners.map((banner, index) => (
                            <SwiperSlide key={index}>
                                <a href="#">
                                    <img src={banner.img} alt={banner.alt} />
                                </a>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className="banner_2">
                    <a href="#">
                        <img src="/img/banner (1).png" alt="Banner" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Slider;