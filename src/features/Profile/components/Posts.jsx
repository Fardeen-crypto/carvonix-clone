import React, { useEffect, useState } from 'react'
import Def from '../../../assets/images/defaultImage.png'
import { useLazyGetPostsQuery } from '../../../Redux/Services/ProfilePageApis'

const Posts = ({ pageId, _id }) => {
    const [page, setPage] = useState(1)
    const [fetchUserPosts, { isLoading }] = useLazyGetPostsQuery()
    const [post, setPost] = useState()
    const [NextPage, setNextPage] = useState()
    const nextPage = (pageNum) => {
        setPage(pageNum)
    }

    const GetPostsData = async () => {
        const body = {
            userId: _id,
            page: page
        }
        try {
            const response = await fetchUserPosts(body).unwrap();
            setPost((prev) => page === 1 ? response.data.docs : [...prev, ...response.data.docs])
            setNextPage(response.data)
        }
        catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        GetPostsData()
    }, [page, _id])


    return (
        <div id={pageId} className='m-2 p-2'>
            <h1 className='text-white text-2xl'>Posts</h1>
            {NextPage?.totalDocs === 0 || isLoading ? <div className='flex flex-col items-center justify-center text-center p-4 h-45 w-full'>
                <i className="text-white text-xl fa-solid fa-ban opacity-70"></i>
                <h1 className='text-white font-extralight opacity-70'>There are no Posts</h1>
            </div> : null}

            <div className='md:grid md:grid-cols-3 gap-2'>

                {post?.map((data, index) => {
                    return <div key={index} className='mt-2 w-fit h-fit rounded-xl overflow-hidden'>
                        <img src={data?.media[0]?.thumbnail || data?.media[0]?.path || Def} alt="" className='h-80 w-80 object-cover' />
                    </div>
                })}

                <div className='mt-4 text-sm text-blue-500'>
                    {NextPage?.hasNextPage ? <button onClick={() => { return nextPage(page + 1) }} className='cursor-pointer active:scale-90 hover:text-blue-400'>See more &darr;</button> : null}
                </div>
            </div>
        </div>
    )
}

export default Posts
