import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../../../assets/images/loading-gif.gif'
import Def from '../../../assets/images/defaultUser.png'
import debounce from 'lodash.debounce';
import Follow from '../../../components/common/Follow'
import { useLazyGetFollowingQuery } from '../../../Redux/Services/ProfilePageApis'

const Following = ({ _id, closeModal }) => {
    const [following, setFollowing] = useState(null)
    const [followingName, setFollowingName] = useState("")
    const [loading, setLoading] = useState(false)
    const [fetchUserFollowing] = useLazyGetFollowingQuery()

    const onChange = (e) => {
        setFollowingName(e.target.value)
    }

    const debouncedonChange = debounce(onChange, 500)

    const getFollowingData = async () => {
        const body = {
            userId: _id,
            username: followingName
        }
        try {
            setLoading(true)
            const response = await fetchUserFollowing(body).unwrap()
            setFollowing(response.data.following)
            setLoading(false)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        getFollowingData()
    }, [_id, followingName])

    return (
        <>
            <div className=' mx-4 mt-8 bg-[#1e1e1f] border border-[#8e8e93] p-2 rounded-xl flex gap-2 items-center'>
                <i className="fa-solid fa-magnifying-glass opacity-60"></i>
                <input onChange={debouncedonChange} placeholder='Search people' type="text" className='w-full outline-none font-light' />
            </div>
            <div className='mt-6 px-4 flex flex-col  gap-4 '>
                {loading ?
                    <div className='flex flex-col items-center justify-center text-center p-4 w-full gap-2'>
                        <img src={Loader} className='h-6 w-6 '></img>
                    </div>
                    : (
                        following?.docs?.map((data, index) => {
                            return <Link onClick={closeModal} key={index} to={`/profile/${data?._id}`}>
                                <Follow src={data?.profileImage || Def} username={data?.username} />
                            </Link>
                        })
                    )}
                {following?.totalDocs === 0 &&
                    <div className='flex flex-col items-center justify-center text-center p-4 h-25 w-full gap-2'>
                        <i className="text-white text-4xl fa-solid fa-ban opacity-50"></i>
                        <h1 className='text-white font-extralight opacity-50'>No Following Found</h1>
                    </div>
                }

            </div>
        </>
    )
}

export default Following
