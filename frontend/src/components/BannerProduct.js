import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import image1 from '../assest/banner/banner01.jpg'
import image2 from '../assest/banner/banner02.jpg'
import image3 from '../assest/banner/banner05.jpg'
import image4 from '../assest/banner/sabseacchi.jpg'
import image5 from '../assest/banner/banner04.jpg'

import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";

const BannerProduct = () => {
    const [currentImage, setCurrentImage] = useState(0);

    const desktopImages = [
        { image: image1, link: '/product-category' },
        { image: image2, link: '/product-category' },
        { image: image3, link: '/product-category' },
        { image: image4, link: '/product-category' },
        { image: image5, link: '/product-category' }
    ];

    const nextImage = () => {
        if (desktopImages.length - 1 > currentImage) {
            setCurrentImage(prev => prev + 1);
        }
    }

    const prevImage = () => {
        if (currentImage !== 0) {
            setCurrentImage(prev => prev - 1);
        }
    }

    useEffect(() => {
        const interval = setInterval(() => {
            if (desktopImages.length - 1 > currentImage) {
                nextImage();
            } else {
                setCurrentImage(0);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [currentImage]);

    return (
        <div className='container mx-auto px-2 rounded'>
            <div className='h-96 w-full bg-slate-200 relative'>
                <div className='absolute z-10 h-full w-full md:flex items-center hidden'>
                    <div className='flex justify-between w-full text-2xl'>
                        <button onClick={prevImage} className='bg-white shadow-md rounded-full p-1'><FaAngleLeft /></button>
                        <button onClick={nextImage} className='bg-white shadow-md rounded-full p-1'><FaAngleRight /></button>
                    </div>
                </div>

                {/* Desktop and tablet version */}
                <div className='hidden md:flex h-full w-full overflow-hidden'>
                    {desktopImages.map((imageData, index) => {
                        return (
                            <Link to={'/#'} key={index} className='w-full h-full min-w-full min-h-full transition-all'>
                                <div className='w-full h-full' style={{ transform: `translateX(-${currentImage * 100}%)` }}>
                                    <img src={imageData.image} className='w-full h-full' alt={`Banner ${index}`} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default BannerProduct;
