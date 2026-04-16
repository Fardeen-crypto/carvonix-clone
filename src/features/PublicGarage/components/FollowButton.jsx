import React, { useState } from 'react'
import { useFollowButtonMutation, useUnFollowButtonMutation } from '../../../Redux/Services/GaragePageApis'
import Gif from '../../../assets/images/loading-gif.gif'

const FollowButton = ({ userId, isFollowed, index }) => {
    const [followButton, { isLoading }] = useFollowButtonMutation()
    const [unFollowButton, { isLoading: unFollowLoading }] = useUnFollowButtonMutation()
    const [button, setButton] = useState(isFollowed)

    const handleFollow = async (userId) => {
        try {
            const response = await followButton(userId)
            setButton((prev) => !prev)
        } catch (error) {
            console.log('error', error)
        }
    }

    const handleUnFollow = async (userId) => {
        try {
            const response = await unFollowButton(userId)
            setButton((prev) => !prev)
        } catch (error) {
            console.log('error', error)
        }
    }

    const handleButtonClick = (userId) => {
        button ? handleUnFollow(userId) : handleFollow(userId)
    }

    return (
        <button onClick={() => handleButtonClick(userId)}
            className='h-10 cursor-pointer border border-white rounded-lg py-1.5 px-4'>
            {isLoading || unFollowLoading === index ? <img src={Gif} className='h-full w-full' /> : button ? "Following" : "Follow"}
        </button>
    )
}

export default FollowButton
