import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Grid, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import Button from '../../../components/ui/Button';
import { Default } from '../../../defaultImages';
import { useLazyGetCommunitiesQuery } from '../../../Redux/Services/MainPageApis';

const Communities = () => {

    const [data, setData] = useState([])
    const [fetchCommunities] = useLazyGetCommunitiesQuery()

    const getPostData = async () => {
        try {
            const response = await fetchCommunities().unwrap()
            setData(response.data.crews.docs);
        } catch (err) {
            console.error('Error fetching posts:', err);
        }
    };

    useEffect(() => {
        getPostData();
    }, []);


    const image = (item) => {

        if (item.bannerImage) {
            return item.bannerImage
        }

        if (item.profileImage) {
            return item.profileImage
        }

        return Default
    }



    return (
        <div className='bg-[#121313] hidden md:block'>
            <div className='max-w-5xl mx-auto p-4'>
                <h1 className='text-white font-bold md:text-xl lg:text-3xl mb-2'>Find New Communities</h1>
                <div className='flex mb-4 justify-between flex-col lg:flex-row font-semibold text-sm'>
                    <h2 className=' text-white text-base opacity-70 '>Explore crews and find your community, connect with like-minded gearheads, share builds, plan meet-ups and more.</h2>
                    <Button className='transition duration-300 ease-in-out hover:-translate-y-1 flex items-center  text-blue-500 cursor-pointer text-xs ' >Explore Builds <i className="text-xs fa-solid fa-arrow-right"></i></Button>

                </div>

                <Swiper
                    className='mySwiper'
                    modules={[Navigation, Grid, A11y]}
                    spaceBetween={5}
                    slidesPerView={4}
                    navigation={{ clickable: true }}
                    breakpoints={{
                        768: {
                            slidesPerView: 3,
                            grid: {
                                rows: 2,
                                fill: 'row',
                            },
                        },
                        1024: {
                            slidesPerView: 4,
                            grid: {
                                rows: 2,
                                fill: 'row',
                            },
                        },
                    }}
                >
                    {data.map((item) => {
                        return (
                            <SwiperSlide key={item.id}>
                                <div className='hover:shadow-2xl  relative p-2 cursor-pointer h-30 w-55 transition duration-300 ease-in-out hover:-translate-y-1'>
                                    <div className='absolute inset-0 w-full bg-cover bg-center rounded-xl' style={{ backgroundImage: `url(${image(item)})` }} />
                                    <div className='relative p-1 z-10 flex flex-col items-start justify-center h-full'>
                                        <h1 className='absolute bottom-0 left-0 font-semibold text-white'>{item.name}</h1>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </div>
    )
}

export default Communities
