import React from 'react'
import { useGetBuildPostsQuery } from '../../../Redux/Services/VehiclePageApis'
import { Default } from '../../../defaultImages'
import Gif from '../../../assets/images/loading-gif.gif'
import '../../../App.css'

const Posts = ({ _id }) => {
    const { data: post, isLoading } = useGetBuildPostsQuery(_id)
    const postData = post?.data?.docs

    return (
        <div >
            {/*Posts Component*/}
            <div className='w-[95%] mx-auto mt-4'>
                <div className='border-b mt-4 border-[#323334] pb-1.25'>
                    <h1 className='text-lg text-white lg:text-2xl'>Posts</h1>
                </div>
                {isLoading ? <div className='w-full h-40 flex items-center justify-center'><img src={Gif} className='h-15 w-15' /></div> : <div className='grid gap-2 grid-cols-3'>
                    {postData?.map((item, index) => {
                        return <div
                            key={index}
                            className="group cursor-pointer hover:shadow-2xl w-full lg:w-[85%]  relative py-2 mt-2"
                        >
                            <div className=" w-full md:h-55 h-40  relative overflow-hidden rounded-xl ">
                                <img
                                    src={item?.media?.path || Default}
                                    className=" w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-115"
                                />
                            </div>
                        </div>
                    })}
                </div>}
            </div>
            {/*Posts Component End*/}
        </div>
    )
}

export default Posts
