import React from 'react'
import {
    DefaultUser
} from '../../../defaultImages'

const StickyProfile = ({ fCount, pCount, bCount, fName, lName, pImage, isFollowed }) => {

    return (

        <div className='hidden lg:block sticky top-38 mr-6 -mt-15 self-start p-4 rounded-lg text-white w-[27%] bg-[#18191a]'>
            <div className='flex items-center gap-4 mt-2'>
                <img src={pImage || DefaultUser} alt="" className='h-15 w-15 rounded-full' />
                <h1 className='text-[#8e8e93] text-lg font-semibold'>{fName} {lName}</h1>
            </div>

            <div className='flex items-center mt-5'>
                <div className='cursor-pointer flex flex-col items-center'>
                    <h1 className='text-xl font-bold'>{fCount}</h1>
                    <h2>Followers</h2>
                </div>
                <div className='bg-gray-500 h-px w-12 rotate-90'></div>
                <div className='cursor-pointer flex flex-col items-center'>
                    <h1 className='text-xl font-bold'>{pCount}</h1>
                    <h2>Posts</h2>
                </div>
                <div className='bg-gray-500 h-px w-12 rotate-90'></div>
                <div className='cursor-pointer flex flex-col items-center'>
                    <h1 className='text-xl font-bold'>{bCount}</h1>
                    <h2>Vehicles</h2>
                </div>
            </div>

            <button className='bg-[#323334] w-full rounded-lg mt-8 cursor-pointer py-2'>
                Follow
            </button>
        </div>


    )
}

export default StickyProfile
