import React from 'react';

const Banner4 = () => {
    const banners = [
        { img: "/img/img (2).png", title: "Break Disc", discount: "70%" },
        { img: "/img/img (7).png", title: "Break Disc", discount: "70%" },
        { img: "/img/img (10).png", title: "Break Disc", discount: "70%" },
        { img: "/img/img (14).png", title: "Break Disc", discount: "70%" }
    ];
    
    return (
        <div className="banner_4">
            <div className="container">
                {banners.map((banner, index) => (
                    <div className="box" key={index}>
                        <a href="#" className="links_btn"></a>
                        <img src={banner.img} alt={banner.title} />
                        <div className="text">
                            <h5>{banner.title}</h5>
                            <h5>deals on this</h5>
                            <div className="sale">
                                <p>Up <br /> To</p>
                                <span>{banner.discount}</span>
                            </div>
                            <h6>Shop Now</h6>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Banner4;