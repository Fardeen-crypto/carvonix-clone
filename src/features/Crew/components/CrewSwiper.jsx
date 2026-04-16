import React, { useEffect, useState } from 'react'
import { DefaultUser } from '../../../defaultImages';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import 'swiper/css/free-mode';
import 'swiper/css/scrollbar';
import { useLazyGetCategoriesQuery } from '../../../Redux/Services/CrewPageApis';

const CrewSwiper = () => {

    const [fetchCategories] = useLazyGetCategoriesQuery()
    const [categories, setCategories] = useState()

    const getCategory = async () => {
        try {
            const response = await fetchCategories().unwrap()
            setCategories(response?.data?.docs)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    return (
        <div>
            <h1 className='text-white text-3xl mb-3'>Your Crews</h1>

            <Swiper
                mousewheel={true}
                navigation={true}
                modules={[Mousewheel, Navigation]}
                breakpoints={{
                    768: {
                        slidesPerView: 4.5,
                    },
                    1024: {
                        slidesPerView: 6.5,
                    },
                }}
            >
                {categories?.map((data, index) => {
                    return <SwiperSlide key={index}>
                        <div className='flex flex-col items-center'>
                            <img src={data?.profileImage || DefaultUser} alt="" className='cursor-pointer h-20 w-20 border-2 border-white rounded-full' />
                            <h1 className='wrap-anywhere text-center text-sm font-semibold'>{data?.name}</h1>
                        </div>
                    </SwiperSlide>
                })}
            </Swiper >
        </div >
    )
}

export default CrewSwiper
