import React, { useEffect, useState } from 'react'
import DropDown from '../../../components/common/DropDown'
import { Link } from 'react-router-dom'
import { Default, DefaultUser } from '../../../defaultImages'
import Gif from '../../../assets/images/loading-gif.gif'
import Arrow from '../../../assets/images/see-more.png'
import 'react-toastify/dist/ReactToastify.css';
import { useLazyGetGaragePosts2Query, useLazyGetGaragePostsQuery } from '../../../Redux/Services/GaragePageApis'
import FollowButton from './FollowButton'

const Garage = () => {
    const [data, setData] = useState()
    const [data2, setData2] = useState()
    const [button, setButton] = useState(true)
    const [eventLoading, setEventLoading] = useState(true)
    const [fetchGaragePosts] = useLazyGetGaragePostsQuery()
    const [fetchGaragePosts2] = useLazyGetGaragePosts2Query()
    // const [followButton] = useFollowButtonMutation()
    // const [unFollowButton] = useUnFollowButtonMutation()

    const GaragePosts = async () => {
        try {
            const response = await fetchGaragePosts().unwrap()
            setData(response.data)
            setEventLoading(false)
        } catch (error) {
            console.log('error', error)
        }
    }

    const GaragePosts2 = async () => {
        try {
            const response = await fetchGaragePosts2().unwrap()
            setButton(false)
            setData2(response.data.docs)
        } catch (error) {
            console.log('error', error)
        }
    }

    // const handleFollow = async (userId, index) => {
    //     try {
    //         setLoading(index)
    //         const response = await followButton(userId)
    //         GaragePosts(userId)
    //         setLoading(null)
    //     } catch (error) {
    //         setLoading(null)
    //         toast.error("User already followed");
    //         console.log('error', error)
    //     }
    // }

    // const handleUnFollow = async (userId, index) => {
    //     try {
    //         setLoading(index)
    //         const response = await unFollowButton(userId)
    //         GaragePosts(userId)
    //         setLoading(null)
    //     } catch (error) {
    //         setLoading(null)
    //         toast.error("Can't UnFollow !!!");
    //         console.log('error', error)
    //     }
    // }

    // const handleButtonClick = (userId, status, index) => {
    //     status ? handleUnFollow(userId, index) : handleFollow(userId, index)
    // }

    useEffect(() => {
        GaragePosts()
    }, [])

    return (
        <div>
            {eventLoading ? <div className='w-full h-screen flex items-center justify-center'><img src={Gif} className='h-10 w-10' /></div> : data?.docs?.map((post, index) => {
                return <div key={index} className='mt-10'>
                    <div className='flex justify-between items-center p-4'>
                        <Link to={`/profile/${post?.userId}`}>
                            <div className='cursor-pointer flex items-center gap-2'>
                                <img className='h-9 rounded-full border border-white' src={post?.user?.profileImage || DefaultUser} alt="" />
                                <h1 className='font-semibold text-sm'>{post?.user?.username}</h1>
                            </div>
                        </Link>
                        <div className='flex gap-2 items-center'>
                            <FollowButton userId={post?.userId} isFollowed={post?.isFollow} index={index} />
                            {/* <button onClick={() => handleButtonClick(post?.userId, post?.isFollow, index)} className='h-10 cursor-pointer border border-white rounded-lg py-1.5 px-4'>{loading === index ? <img src={Gif} className='h-full w-full' /> : post?.isFollow ? "Following" : "Follow"}</button> */}
                            <DropDown icon={<i className="outline-0 cursor-pointer opacity-50 hover:opacity-100 fa-solid fa-ellipsis"></i>}>
                                <Link to={`/profile/${post?.userId}`}>
                                    <button
                                        className="outline-0 cursor-pointer flex gap-3 items-center px-4 py-2 text-left text-sm"
                                    >
                                        <img className='h-6 rounded-full' src={post?.user?.profileImage || DefaultUser} alt="" />
                                        Profile
                                    </button>
                                </Link>
                            </DropDown>
                        </div>
                    </div>
                    <div className='h-90'>
                        <img src={post?.bannerImage || Default} alt="" className='h-full object-cover' />
                    </div>
                    <div className='mt-2'>
                        <p className='text-xs'>{post?.year?.value} {post?.make} {post?.model}</p>
                        <h1 className='text-xl'>{post?.name}</h1>
                    </div>
                    <div className='w-full h-px bg-white opacity-20 mt-3'></div>
                </div>
            })}

            {eventLoading ? null : <div className='w-full flex justify-end'>
                {button && <button onClick={GaragePosts2} className='opacity-70 hover:opacity-100 cursor-pointer flex items-center gap-2 my-2 mr-1 md:mr-0 py-2 px-3 rounded-2xl bg-[#18191a]'>
                    <img src={Arrow} alt="" className='h-6 invert grayscale brightness-200 ' />
                    See more</button>}
            </div>}

            {data2?.map((post, index) => {
                return <div key={index} className='mt-10'>
                    <div className='flex justify-between items-center p-4'>
                        <div className='flex items-center gap-2'>
                            <img className='h-9 rounded-full border border-white' src={post?.user?.profileImage || DefaultUser} alt="" />
                            <h1 className='font-semibold text-sm'>{post?.user?.username}</h1>
                        </div>
                        <div className='flex gap-2 items-center'>
                            <FollowButton userId={post?.userId} isFollowed={post?.isFollow} index={index} />
                            {/* <button onClick={() => handleButtonClick(post?.userId, post?.isFollow)} className='h-10 cursor-pointer border border-white rounded-lg py-1.5 px-4'>{loading ? <img src={Gif} className='h-full w-full' /> : post?.isFollow ? "Following" : "Follow"}</button> */}
                            <DropDown _id={post?.userId} profileImage={post?.user?.profileImage} />
                        </div>
                    </div>
                    <div className='h-90'>
                        <img src={post?.bannerImage || Default} alt="" className='h-full object-cover' />
                    </div>
                    <div className='mt-2'>
                        <p className='text-xs'>{post?.year?.value} {post?.make} {post?.model}</p>
                        <h1 className='text-xl'>{post?.name}</h1>
                    </div>
                    <div className='w-full h-px bg-white opacity-20 mt-3'></div>
                </div>
            })
            }

        </div>

    )
}

export default Garage
