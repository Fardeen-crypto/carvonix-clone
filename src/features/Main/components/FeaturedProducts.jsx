import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/scrollbar';
import Button from '../../../components/ui/Button';
import Typography from '../../../components/typography/Typography';
import { useLazyGetFeaturedProductsQuery } from '../../../Redux/Services/MainPageApis';

const FeaturedProducts = () => {
    const [data, setData] = useState([])
    const [fetchProducts] = useLazyGetFeaturedProductsQuery()

    const getPostData = async () => {
        try {
            const response = await fetchProducts().unwrap()
            setData(response.data);
        } catch (err) {
            console.error('Error fetching posts:', err);
        }
    };

    useEffect(() => {
        getPostData();
    }, []);

    return (
        <div className='bg-[#121313] hidden md:block'>
            <div className='max-w-5xl p-4 mx-auto'>
                <Typography variant='h1' className='text-white md:text-xl lg:text-3xl py-2'>Featured Products</Typography>

                <Swiper
                    // install Swiper modules
                    modules={[Navigation, A11y]}
                    spaceBetween={15}
                    slidesPerView={4}
                    navigation={{ clickable: true }}
                    breakpoints={{
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 15,
                        },
                        // when window width is >= 1024px
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 15,
                        },
                    }}
                >

                    {data.map((item) => {
                        return (
                            <SwiperSlide>
                                <div key={item.id} className='cursor-pointer h-full transition duration-300 ease-in-out hover:-translate-y-1'>
                                    <img src={item.imageUrl} alt="" className='h-50 object-cover w-full rounded-xl bg-white' />

                                    <h1 className='text-white font-semibold line-clamp-1'>{item.title}</h1>
                                    <p className=' text-xs  text-white opacity-80' >MPN#: {item.sku} </p>
                                    <h1 className='text-white mt-2 text-xl font-semibold '>${item.price}</h1>
                                    <Button className='cursor-pointer py-2 mt-2  text-center bg-blue-600 text-white  w-full font-semibold rounded-lg'>Add To Cart</Button>

                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </div >
    )
}

export default FeaturedProducts
