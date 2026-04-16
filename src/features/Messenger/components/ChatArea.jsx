import React, { useCallback, useEffect, useState } from 'react'
import { DefaultUser } from '../../../defaultImages'
import debounce from 'lodash.debounce'
import { Link } from 'react-router-dom'
import { useLazyGetChatsQuery } from '../../../Redux/Services/MessengerPageApis'

const ChatArea = () => {
    const [messages, setMessages] = useState()
    const [chatName, setChatName] = useState("")
    const [fetchChats] = useLazyGetChatsQuery()

    const GetMsgs = async () => {
        try {
            const response = await fetchChats(chatName).unwrap()
            setMessages(response.data)
        } catch (error) {
            console.log('error', error)
        }
    }

    const debouncedChangeHandler = () => debounce(GetMsgs, 1000)

    const handleChange = (e) => {
        setChatName(e.target.value);
        debouncedChangeHandler(e.target.value);
    };

    const clearInput = useCallback(() => {
        setChatName('');
    }, [debouncedChangeHandler]);

    useEffect(() => {
        GetMsgs()
    }, [chatName])

    return (
        <div>
            <div className='bg-[#323334] my-2 mx-4 flex items-center gap-2 px-3 py-1.5 rounded-lg'>
                <i className="text-white fa-solid fa-magnifying-glass opacity-60"></i>
                <input
                    value={chatName}
                    onChange={handleChange} type="text" placeholder='Search people' className='outline-none w-full text-white' />
                {chatName === "" ? null : <i onClick={clearInput} className="text-blue-500 fa-solid fa-xmark cursor-pointer"></i>}
            </div>
            <div className='p-4'>
                {messages?.totalDocs === 0 ? <div className='flex flex-col items-center justify-center text-center p-4  w-full'>
                    <i className="text-white text-xl fa-solid fa-2x fa-ban opacity-50"></i>
                    <h1 className='text-white text-xl mt-2 font-extralight opacity-50'>No Chat Found</h1>
                </div>
                    :
                    messages?.docs?.map((data, index) => {
                        return <Link key={index} to={`/view-chat/${data?.user?._id}`} state={{ profileData: data }} >
                            <div className='group flex justify-between gap-4 items-center mb-4 cursor-pointer'>
                                <div className='flex items-center gap-4'>
                                    <img src={data?.user?.profileImage || DefaultUser} alt="" className='h-8 w-8 border border-white rounded-full' />
                                    <div>
                                        <h1 className='font-bold text-lg'>{data?.user?.username}</h1>
                                        <p className={`${data?.unseenMessageCount === 0 ? 'opacity-60' : 'opacity-100'} line-clamp-2 text-xs wrap-anywhere`}>
                                            {data?.latestMessage?.messageContent}
                                        </p>
                                    </div>
                                </div>
                                <div className='flex items-center gap-2'>
                                    {data?.unseenMessageCount === 0 ? null : <p className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center">
                                        {data?.unseenMessageCount}
                                    </p>}
                                    <div className='md:hidden group-hover:block'><i className=" opacity-60 fa-solid fa-ellipsis"></i></div>
                                </div>
                            </div>
                        </Link>
                    })}
            </div>
        </div>
    )
}

export default ChatArea
