import React from 'react'
import { Default } from '../../../defaultImages'
import { useGetBuildFollowCountQuery } from '../../../Redux/Services/VehiclePageApis'

const BgImage = ({ BG, posts, _id }) => {
    const { data: build } = useGetBuildFollowCountQuery(_id)

    return (
        <div>
            {/*Background Image Component*/}
            <img
                src={BG || Default}
                alt=""
                className='h-37 md:h-75 lg:h-140 w-full object-cover object-center'
            />
            {/*Background Image Component End*/}

            {/*Vehicle Stats Component*/}
            <div className='absolute top-20 md:top-43 lg:top-105 lg:left-18 w-full md:w-fit md:left-8 flex items-center p-4 justify-end md:justify-start lg:gap-4 text-white text-xs text-center'>
                <div className='cursor-pointer'>
                    <h1 className='text-xl md:text-base lg:text-xl font-bold'>{build?.data?.followerCount}</h1>
                    <h2 className='text-lg md:text-base md:font-semibold'>Followers</h2>
                </div>
                <div className='bg-gray-500 h-px w-12 rotate-90'></div>
                <div className='cursor-pointer'>
                    <h1 className='text-xl md:text-base lg:text-xl font-bold'>{posts}</h1>
                    <h2 className='text-lg md:text-base md:font-semibold'>Posts</h2>
                </div>
                <div className='bg-gray-500 h-px w-12 rotate-90'></div>
                <div className='cursor-pointer'>
                    <h1 className='text-xl md:text-base lg:text-xl font-bold'>0</h1>
                    <h2 className='text-lg md:text-base md:font-semibold'>Mods</h2>
                </div>
            </div>
            {/*Vehicle Stats Component End*/}

        </div>
    )
}

export default BgImage
