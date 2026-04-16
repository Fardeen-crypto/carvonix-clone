import React, { useEffect, useState } from 'react'
import Loader from '../../../assets/images/loading-gif.gif'
import Def from '../../../assets/images/defaultUser.png'
import { Link } from 'react-router-dom'
import debounce from 'lodash.debounce';
import Follow from '../../../components/common/Follow'
import { useLazyGetFollowedQuery } from '../../../Redux/Services/ProfilePageApis'

const Followed = ({ _id, closeModal }) => {
    const [followed, setFollowed] = useState(null)
    const [loading, setLoading] = useState(false)
    const [followedName, setFollowedName] = useState("")
    const [fetchUserFollowed] = useLazyGetFollowedQuery()

    const onChange = (e) => {
        setFollowedName(e.target.value)
    }

    const debouncedonChange = debounce(onChange, 500)

    const getFollowedData = async () => {
        const body = {
            userId: _id,
            username: followedName
        }
        try {
            setLoading(true)
            const response = await fetchUserFollowed(body).unwrap()
            setFollowed(response.data)
            setLoading(false)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        getFollowedData()
    }, [_id, followedName])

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
                        followed?.docs?.map((data, index) => {
                            return <Link onClick={closeModal} key={index} to={`/profile/${data?._id}`}>
                                <Follow src={data?.bannerImage || Def} username={data?.name} />
                            </Link>
                        })
                    )}
                {followed?.totalDocs === 0 &&
                    <div className='flex flex-col items-center justify-center text-center p-4 h-25 w-full gap-2'>
                        <i className="text-white text-4xl fa-solid fa-ban opacity-50"></i>
                        <h1 className='text-white font-extralight opacity-50'>No Followed Vehicles</h1>
                    </div>
                }

            </div>
        </>
    )
}

export default Followed
