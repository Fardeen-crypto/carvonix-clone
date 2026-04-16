import React, { useEffect, useState } from 'react'
import Car from '../../../assets/images/engine2.jpg'
import { Default } from '../../../defaultImages'
import { useLazyGetRecommendedQuery } from '../../../Redux/Services/CrewPageApis'

const Recommended = () => {
    const [fetchRecommended] = useLazyGetRecommendedQuery()
    const [recommended, setRecommended] = useState(null)

    const getCategory = async () => {
        try {
            const response = await fetchRecommended().unwrap()
            setRecommended(response?.data?.docs)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    return (
        <div>
            <div className='mt-4 flex justify-between items-center'>
                <div className='items-center flex gap-2'>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#FFA901"></circle><path d="M3.75 11.9173L7.25 8.41732L9.58333 10.7507L14.25 6.08398" stroke="white" stroke-linecap="round" stroke-linejoin="round"></path><path d="M14.25 7.83398V6.08398H12.5" stroke="white" stroke-linecap="round"></path></svg>
                    <h1 className='text-lg font-semibold'>Recommended</h1>
                </div>
                <div className='flex items-center'>
                    <h1 className='text-blue-500 text-xs cursor-pointer'>View All</h1>
                    <div>
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.25 11.25L10 7.5L6.25 3.75" stroke="#387AFF" stroke-linecap="round"></path></svg>
                    </div>
                </div>
            </div>

            <div className='border-b mt-2 lg:grid lg:grid-cols-2 gap-2 pb-6 border-[#323334]'>
                {recommended?.map((item, index) => {
                    return <div key={index} className='cursor-pointer flex items-center justify-between my-3'>
                        <div className='flex items-center gap-4'>
                            <img src={item?.profileImage || Default} alt="" className='h-15 object-cover rounded-lg w-15' />
                            <div>
                                <h1 className='text-sm'>{item?.name}</h1>
                                <h2 className='w-40 h-10 wrap-break-word text-xs text-[#8e8e93]'>
                                    {item?.hashtags[0]} {item?.hashtags?.length > 1 && "•"} {item?.hashtags[1]} {item?.hashtags?.length > 2 && "•"} {item?.hashtags[2]}
                                </h2>
                            </div>
                        </div>
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M12.5 22.5L20 15L12.5 7.5" stroke="white" stroke-width="2" stroke-linecap="round"></path></svg>
                        </div>
                    </div>
                })}
            </div>

        </div>
    )
}

export default Recommended
