import React, { useEffect, useState } from 'react'
import Car from '../../../assets/images/engine2.jpg'
import { useLazyGetCategoriesQuery } from '../../../Redux/Services/CrewPageApis'
import { Default } from '../../../defaultImages'

const Categories = () => {
    const [fetchCategories] = useLazyGetCategoriesQuery()
    const [categories, setCategories] = useState()

    const getCategory = async () => {
        try {
            const response = await fetchCategories().unwrap()
            setCategories(response?.data?.docs)
        } catch (error) {
            console.log('error', error)
        }
    }

    const limitedItems = categories?.slice(0, 6);

    useEffect(() => {
        getCategory()
    }, [])

    return (
        <div>
            <h1 className='text-2xl font-semibold'>Categories</h1>
            <div className='mt-4 flex justify-between items-center'>
                <div className='items-center flex gap-2'>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#0FAE3C"></circle><path fill-rule="evenodd" clip-rule="evenodd" d="M9 14.25C9 14.25 12.5 10.575 12.5 7.25C12.5 5.317 10.933 3.75 9 3.75C7.067 3.75 5.5 5.317 5.5 7.25C5.5 10.575 9 14.25 9 14.25Z" stroke="white"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M9.00033 7.83268C9.32249 7.83268 9.58366 7.57152 9.58366 7.24935C9.58366 6.92718 9.32249 6.66602 9.00033 6.66602C8.67816 6.66602 8.41699 6.92718 8.41699 7.24935C8.41699 7.57152 8.67816 7.83268 9.00033 7.83268Z" stroke="white"></path></svg>
                    <h1 className='text-lg font-semibold'>Near you</h1>
                </div>
                <div className='flex items-center'>
                    <h1 className='text-blue-500 text-xs cursor-pointer'>View All</h1>
                    <div>
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.25 11.25L10 7.5L6.25 3.75" stroke="#387AFF" stroke-linecap="round"></path></svg>
                    </div>
                </div>
            </div>

            <div className='lg:grid lg:grid-cols-2 gap-2 border-b pb-6 border-[#323334]'>
                {limitedItems?.map((item, index) => {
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

export default Categories