import React, { useState } from 'react'
import '../../../App.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';

const Modal = ({ images, setModal }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    return (
        <div
            className='fixed z-70 top-15   bottom-0  w-full h-screen bg-[rgba(24,25,26,.812)] flex justify-center items-center'>
            <div className='fixed rounded-lg top-15   h-screen lg:h-144 lg:my-3 w-full z-80 text-white md:w-120 '>
                <div className='w-full flex justify-end text-white'><i onClick={() => setModal(false)} className="fa-solid fa-xmark text-xl cursor-pointer"></i></div>

                <Swiper
                    style={{
                        '--swiper-navigation-color': '#fff',
                        '--swiper-pagination-color': '#fff',
                    }}
                    loop={true}
                    spaceBetween={10}
                    navigation={true}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="mySwiper2 w-full"
                >
                    {images?.map((item, index) => {
                        return <SwiperSlide key={index}>
                            <img src={item?.path} className='h-60 w-60 md:h-100 object-cover md:w-150 mx-auto' />
                        </SwiperSlide>
                    })}

                </Swiper>
                <Swiper
                    onSwiper={setThumbsSwiper}
                    loop={true}
                    slidesPerView={5}
                    freeMode={true}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="mySwiper mt-2"
                >
                    {images?.map((item, index) => {
                        return <SwiperSlide key={index}>
                            <img src={item?.path} className='h-15 w-15 md:h-20 md:w-20 object-cover rounded-lg ' />
                        </SwiperSlide>
                    })}
                </Swiper>
            </div>
        </div>
    )
}

export default Modal



/* <Modal setOpenModal={setGallery}>
                        <div className='w-full absolute '>
                            <Swiper
                                style={{
                                    '--swiper-navigation-color': '#fff',
                                    '--swiper-pagination-color': '#fff',
                                }}
                                loop={true}
                                spaceBetween={10}
                                navigation={true}
                                thumbs={{ swiper: thumbsSwiper }}
                                modules={[FreeMode, Navigation, Thumbs]}
                                className="mySwiper2 w-full"
                            >
                                {images?.map((item, index) => {
                                    return <SwiperSlide key={index}>
                                        <img src={item?.path} className='h-100 object-cover w-150 mx-auto' />
                                    </SwiperSlide>
                                })}

                            </Swiper>
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                loop={true}
                                slidesPerView={5}
                                freeMode={true}
                                watchSlidesProgress={true}
                                modules={[FreeMode, Navigation, Thumbs]}
                                className="mySwiper mt-2"
                            >
                                {images?.map((item, index) => {
                                    return <SwiperSlide key={index}>
                                        <img src={item?.path} className='h-20 w-20 object-cover rounded-lg border border-blue-500' />
                                    </SwiperSlide>
                                })}
                            </Swiper>
                        </div>
                    </Modal> */