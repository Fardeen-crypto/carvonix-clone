import { useState } from 'react'
import Gif from '../../../assets/images/loading-gif.gif'
import { useFollowButtonMutation, useUnFollowButtonMutation } from '../../../Redux/Services/ProfilePageApis'

const FollowButton = ({ _id, isFollowed }) => {
    const [followButton, { isLoading }] = useFollowButtonMutation()
    const [unFollowButton, { isLoading: unFollowLoading }] = useUnFollowButtonMutation()
    const [button, setButton] = useState(isFollowed)

    const handleFollow = async (userId) => {
        try {
            const response = await followButton(userId)
            setButton((prev) => !prev)
        } catch (error) {
            toast.error("User already followed");
            console.log('error', error)
        }
    }

    const handleUnFollow = async (userId) => {
        try {
            const response = await unFollowButton(userId)
            setButton((prev) => !prev)
        } catch (error) {
            toast.error("Can't UnFollow !!!");
            console.log('error', error)
        }
    }

    const handleButtonClick = (userId) => {
        button ? handleUnFollow(userId) : handleFollow(userId)
    }

    return (
        <button onClick={() => handleButtonClick(_id)} className='cursor-pointer px-4 py-0.5 bg-blue-500 text-white  md:px-6 md:h-8 rounded-lg'>{isLoading || unFollowLoading ? <img src={Gif} className='h-full w-full' /> : button ? "Following" : "Follow"}        </button>
    )
}

export default FollowButton