import React, { useEffect, useState } from 'react'
import Loader from '../../../assets/images/loading-gif.gif'
import { Link } from 'react-router-dom'
import Def from '../../../assets/images/defaultUser.png'
import debounce from 'lodash.debounce'
import Follow from '../../../components/common/Follow'
import { useLazyGetFollowersQuery } from '../../../Redux/Services/ProfilePageApis'

const Followers = ({ _id, closeModal }) => {
    const [followers, setFollowers] = useState(null)
    const [followerName, setFollowerName] = useState("")
    const [fetchUserFollowers, { isLoading }] = useLazyGetFollowersQuery()

    const onChange = (e) => {
        setFollowerName(e.target.value)
    }

    const debouncedonChange = debounce(onChange, 1000)

    const getFollowersData = async () => {
        const body = {
            userId: _id,
            username: followerName
        }
        try {
            const response = await fetchUserFollowers(body).unwrap()
            setFollowers(response.data)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        getFollowersData()
    }, [_id, followerName])

    return (
        <>
            <div className=' mx-4 mt-8 bg-[#1e1e1f] border border-[#8e8e93] p-2 rounded-xl flex gap-2 items-center'>
                <i className="fa-solid fa-magnifying-glass opacity-60"></i>
                <input onChange={debouncedonChange} placeholder='Search people' type="text" className='w-full outline-none font-light' />
            </div>
            <div className='mt-6 px-4 flex flex-col gap-4 no-scrollbar overflow-y-auto'>
                {isLoading ?
                    <div className='flex flex-col items-center justify-center text-center p-4 w-full gap-2'>
                        <img src={Loader} className='h-6 w-6 '></img>
                    </div>
                    : (
                        followers?.docs?.map((data, index) => {
                            return <Link onClick={closeModal} key={index} to={`/profile/${data?._id}`}>
                                <Follow src={data?.profileImage || Def} username={data?.username} />
                            </Link>
                        })
                    )}
                {followers?.totalDocs === 0 && <div className='flex flex-col items-center justify-center text-center p-4 h-25 w-full gap-2'>
                    <i className="text-white text-4xl fa-solid fa-ban opacity-50"></i>
                    <h1 className='text-white font-extralight opacity-50'>No Followers Found</h1>
                </div>}
            </div>
        </>
    )
}

export default Followers
