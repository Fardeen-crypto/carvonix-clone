import React, { useEffect, useState } from 'react'
import { Default } from '../../../defaultImages'
import Button from '../../../components/ui/Button'
import Typography from '../../../components/typography/Typography'
import { useLazyGetCommunitiesQuery } from '../../../Redux/Services/MainPageApis'

const CarCulture = () => {
    const [fetchCommunities] = useLazyGetCommunitiesQuery()
    const [data, setData] = useState([])

    const getPostData = async () => {
        try {
            const response = await fetchCommunities().unwrap()
            console.log('response', response)
            setData(response.data.events.docs);
        } catch (err) {
            console.error('Error fetching posts:', err);
        }
    };

    useEffect(() => {
        getPostData();
    }, []);


    return (
        <div className='w-full text-white bg-[#121313] py-6 '>
            <div className='max-w-5xl mx-auto p-4'>
                <h1 className='text-3xl font-semibold'>Car Culture Is Better Together</h1>
                <div className='flex justify-between'>
                    <p className='mt-1 font-semibold opacity-70 text-sm'>From small meetups to city-wide events, planning meetups and connecting with fellow enthusiasts is a few clicks away.</p>
                    <Button className='transition duration-300 ease-in-out hover:-translate-y-1 cursor-pointer text-xs text-blue-600 flex items-center'>Explore More <i class="fa-solid fa-arrow-right"></i></Button>
                </div>

                <div className='flex'>
                    {data?.map((item, index) => {
                        return <div key={index} className='relative cursor-pointer p-2 h-50 w-42 m-2 transition duration-300  ease-in-out hover:-translate-y-1'>
                            <div class="absolute inset-0 w-full bg-cover bg-center  rounded-xl " style={{ backgroundImage: `url(${item?.crew?.bannerImage || Default})` }}></div>
                            <div class="relative  z-10 flex flex-col items-start justify-center h-full">
                                <div className='absolute top-0 left-0 bg-[#212225b3] opacity-75    px-3 p-0.5 border border-white rounded-lg' >
                                    <p className='text-xs '>Dec</p>
                                    <p className='text-lg '>10</p>
                                </div>
                                <div>
                                    <span className='absolute bottom-0 left-0' >
                                        <Typography variant='p' className='text-base'>{item?.title}</Typography>
                                        <Typography variant='p' className='text-xs'>{item?.crew?.name}</Typography>
                                    </span>
                                </div>
                            </div>
                        </div>
                    })}


                </div>
            </div>
        </div>
    )
}

export default CarCulture
