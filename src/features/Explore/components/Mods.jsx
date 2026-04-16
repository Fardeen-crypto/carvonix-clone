import React, { useEffect, useState } from 'react'
import { Suspension, Exterior, Wheels, Performance, Interior, Drivetrain, Lighting, Electrical, Maintenance } from '../../../partImages'
import { useGetBuildDetailsQuery, useLazyGetCategoryDetailsQuery } from '../../../Redux/Services/VehiclePageApis'
import Def from '../../../assets/images/defaultImage.png'
import Gif from '../../../assets/images/loading-gif.gif'

const Mods = ({ _id }) => {
    const images = { Suspension, Exterior, Wheels, Performance, Interior, Drivetrain, Lighting, Electrical, Maintenance }
    const { data, isLoading } = useGetBuildDetailsQuery(_id)
    const details = data?.data?.categories
    const [clicked, setClicked] = useState(null)
    const [properties, setProperties] = useState(null)
    const [fetchCategoryDetails, { isLoading: categoryLoading }] = useLazyGetCategoryDetailsQuery()

    const getDetails = async (categoryId, name) => {
        const body = {
            _id: _id,
            categoryId: categoryId
        }
        try {
            const response = await fetchCategoryDetails(body).unwrap()
            console.log('category details', response?.data?.docs)
            setProperties(response?.data?.docs)
            setClicked({
                name: name
            })
        } catch (error) {
            console.log('error', error)
        }
    }

    return (
        <div>
            <div className='w-[98%] mx-auto mt-4'>
                <div className='border-b mt-4 border-[#323334] pb-1.25'>
                    <h1 className='text-lg text-white lg:text-2xl'>Mods</h1>
                </div>
                {isLoading ? <div className='w-full h-40 flex items-center justify-center'>
                    <img src={Gif} alt="" className='flex items-center justify-center h-15 w-15' />
                </div> : <div className='grid mt-2 grid-cols-3 gap-2 md:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5'>
                    {details?.map((item, index) => {
                        return <> <div
                            onClick={item?.totalCategoryComponents > 0 ? () => getDetails(item?._id, item?.name) : undefined}
                            key={index} className={`bg-[rgb(33_34_37)] text-center cursor-not-allowed h-20 flex flex-col items-start justify-start p-1 rounded-lg ${item?.totalCategoryComponents > 0 && "cursor-pointer border-2 border-blue-500"}`}>
                            <div className='flex md:gap-2 items-center'>
                                <h1 className='text-xs text-[rgb(142_142_147)]'>{item?.name}</h1>
                                <img src={images[item?.name]} alt="" className={`opacity-20 drop-shadow-[0_0_0_grey] ${item?.totalCategoryComponents > 0 && 'opacity-100 '} `} />
                            </div>
                            {item?.totalCategoryComponents > 0 && <h1 className=' text-lg font-semibold text-blue-500'>{item?.totalCategoryComponents}</h1>}
                        </div >
                        </>
                    })}
                </div>}
                {clicked && <div className='text-white mt-6'>
                    <div className='flex items-center gap-2'>
                        <img src={images[clicked?.name]} alt="" className='opacity-100' />
                        <h1 className='text-lg'>{clicked?.name} mods</h1>
                    </div>
                    {properties?.map((item, index) => {
                        return <div key={index} className='mt-4 border-b border-[#212225] cursor-pointer pb-4 flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <div><img src={item?.post?.media[0]?.path || item?.post?.media[1]?.path || Def} alt="" className='w-12 h-12 rounded-lg object-cover' /></div>
                                <div>
                                    <h1 className='text-sm text-blue-500' >{item?.name}</h1>
                                    <h2>{item?.sub?.name}</h2>
                                </div>
                            </div>
                            <div className='cursor-pointer'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M12.5 22.5L20 15L12.5 7.5" stroke="white" stroke-width="2" stroke-linecap="round"></path></svg>
                            </div>
                        </div>
                    })}
                </div>}
            </div>
        </div >
    )
}

export default Mods
