import React, { useEffect, useState } from 'react'
import { DefaultUser } from '../../../defaultImages'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/grid';
import 'swiper/css/free-mode';
import 'swiper/css/scrollbar';
import { Link } from 'react-router-dom';
import { useLazyGetChatHeadsQuery } from '../../../Redux/Services/MessengerPageApis';

const ChatSwiper = ({ spv, spv1, spv2 }) => {
    const [chats, setChats] = useState()
    const [fetchChatHeads] = useLazyGetChatHeadsQuery()

    const getChats = async () => {
        try {
            const response = await fetchChatHeads().unwrap()
            setChats(response.data)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        getChats()
    }, [])

    return (
        <>
            <Swiper
                mousewheel={true}
                modules={[Mousewheel]}
                spaceBetween={10}
                slidesPerView={spv}
                breakpoints={{
                    768: { slidesPerView: spv1 },
                    1440: { slidesPerView: spv2 },
                }}
            >
                {chats?.map((data, index) => {
                    return <SwiperSlide key={index}>
                        <div className='flex flex-col items-center'>
                            <Link to={`/profile/${data?._id}`}>
                                <img src={data?.profileImage || DefaultUser} alt="" className='cursor-pointer h-15 w-15 rounded-full' />
                            </Link>
                            <h1 className='wrap-anywhere text-center text-sm font-semibold'>{data.username}</h1>
                        </div>
                    </SwiperSlide>
                })}
            </Swiper >
        </>
    )
}
export default ChatSwiper