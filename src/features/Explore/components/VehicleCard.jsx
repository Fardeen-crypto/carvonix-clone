import React, { useEffect, useState } from 'react'
import { useFollowBuildMutation, useLazyGetBuildQuery, useUnFollowBuildMutation } from '../../../Redux/Services/VehiclePageApis'
import Gif from '../../../assets/images/loading-gif.gif'

const VehicleCard = ({ name, model, make, year, _id }) => {
    const [followButton, { isLoading }] = useFollowBuildMutation()
    const [fetchBuild] = useLazyGetBuildQuery()
    const [unFollowButton, { isLoading: unFollowLoading }] = useUnFollowBuildMutation()
    const [followBtn, setFollowBtn] = useState()

    const getBuild = async () => {
        const response = await fetchBuild(_id).unwrap()
        console.log('first', response?.data?.build?.hasFollowedBuild)
        setFollowBtn(response?.data?.build?.hasFollowedBuild)
    }

    const handleFollow = async (userId) => {
        try {
            const response = await followButton(userId)
            getBuild()
            setFollowBtn((prev) => !prev)
        } catch (error) {
            console.log('error', error)
        }
    }
    const handleUnFollow = async (userId) => {
        try {
            const response = await unFollowButton(userId)
            getBuild()
            setFollowBtn((prev) => !prev)
        } catch (error) {
            console.log('error', error)
        }
    }

    const handleButton = (userId) => {
        followBtn ? handleUnFollow(userId) : handleFollow(userId)
    }

    useEffect(() => {
        getBuild()
    }, [])

    return (
        <div>
            <div className='bg-[#18191a] md:relative bottom-15 text-white w-[93%] md:w-[88%] lg:w-[90%] md:px-5 rounded-lg mx-auto border-b-2 border-[#323334]'>
                <div className='flex justify-between items-center pt-8 px-3'>
                    <div className='flex bg-[#212225] w-fit py-0.5 px-1.5 gap-2 rounded-xl'>
                        <div className='bg-blue-500 h-4 w-4 rounded-full'></div>
                        <h1 className='text-xs'>Currently Own</h1>
                    </div>
                    <button onClick={() => handleButton(_id)} className='flex items-center justify-center  outline-none cursor-pointer bg-blue-500 h-11  w-35  text-sm  rounded-lg md:text-lg md:font-semibold'>
                        {isLoading || unFollowLoading ? <img src={Gif} className='h-9 w-9' /> : followBtn ? "Unfollow" : "Follow"}
                    </button>
                </div>

                <div className='mt-4 ml-2 md:text-lg lg:text-xl'>
                    <h1>{name}</h1>
                </div>

                <div className='flex gap-3 p-4 font-semibold text-xs md:text-sm'>
                    <div className='border border-[#323334] w-fit py-2 px-4 rounded-lg'>{model}</div>
                    <div className='border border-[#323334] w-fit py-2 px-4 rounded-lg'>{make}</div>
                    <div className='border border-[#323334] w-fit py-2 px-4 rounded-lg'>{year}</div>
                </div>

                <div className='text-sm mt-6 text-[#8e8e93] flex p-2 w-full justify-between md:justify-around'>
                    <a href='#Summary' className='cursor-pointer'>Summary</a>
                    <a href='#Posts' className='cursor-pointer'>Posts</a>
                    <a href='#Mods' className='cursor-pointer'>Mods</a>
                </div>
            </div>

        </div>
    )
}

export default VehicleCard
