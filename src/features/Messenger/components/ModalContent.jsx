import React, { useEffect, useState } from 'react'
import Follow from '../../../components/common/Follow'
import { DefaultUser } from '../../../defaultImages'
import debounce from 'lodash.debounce'
import { Link } from 'react-router-dom'
import { useLazyGetNewChatsQuery } from '../../../Redux/Services/MessengerPageApis'

const ModalContent = () => {
    const [Chats, setChats] = useState()
    const [NextPage, setNextPage] = useState(null)
    const [page, setPage] = useState(1)
    const [chatName, setChatName] = useState("")
    const [fetchNewChats] = useLazyGetNewChatsQuery()

    const getNewChats = async () => {
        const body = {
            username: chatName,
            page: page
        }
        try {
            const response = await fetchNewChats(body).unwrap()
            setChats((prev) => page === 1 ? response.data.docs : [...prev, ...response.data.docs])
            setNextPage(response.data)
        } catch (error) {
            console.log('error', error)
        }
    }

    const handleChange = (e) => {
        setChatName(e.target.value)
    }

    const debounceOnChange = debounce(handleChange, 1000)

    const nextPage = (pageNum) => {
        setPage(pageNum)
    }

    useEffect(() => {
        getNewChats()
    }, [chatName, page])

    return (
        <div>
            <div className=' mx-4 mt-4 bg-[#1e1e1f] border border-[#8e8e93] p-2 rounded-xl flex gap-2 items-center'>
                <i className="fa-solid fa-magnifying-glass opacity-60"></i>
                <input onChange={debounceOnChange} placeholder='Search people' type="text" className='w-full outline-none font-light' />
                {/* {chatName === "" ? null : <i className="text-blue-500 fa-solid fa-xmark cursor-pointer"></i>} */}
            </div>
            <div className='p-4 flex flex-col gap-10'>
                {Chats?.map((data, index) => {
                    return <Link key={index} to={`/view-chat/${data?._id}`} state={{ profileData: data }} >
                        <Follow src={data?.profileImage || DefaultUser} username={data?.username} />
                    </Link>
                })}
            </div>
            {NextPage?.hasNextPage && <div className='w-full flex items-center justify-center my-6'>
                <button onClick={() => nextPage(page + 1)} className='cursor-pointer'>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" role="button"><g id="add"><path id="Path 2" d="M17 12H7" stroke="white" stroke-linecap="round"></path><path id="Path 2_2" d="M12 17V7" stroke="white" stroke-linecap="round"></path><path id="Oval" fill-rule="evenodd" clip-rule="evenodd" d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="white"></path></g></svg>
                </button>
            </div>}

        </div>
    )
}

export default ModalContent
