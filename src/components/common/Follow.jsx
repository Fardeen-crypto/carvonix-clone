import React from 'react'

const Follow = ({ src, username }) => {
    return (
        <div className='flex justify-between items-center mt-2 cursor-pointer'>
            <div className='flex gap-4 items-center'>
                <img src={src} alt="" className='h-11 rounded-full' />
                <h1 className='font-semibold'>{username}</h1>
            </div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 18L16 12L10 6" stroke="#F5F5F5" stroke-linecap="round"></path></svg>
        </div>

    )
}

export default Follow