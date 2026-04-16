import React, { useEffect, useMemo, useState } from 'react'
import SideBar from '../../../components/common/SideBar'
import { DefaultUser } from '../../../defaultImages'
import { Link, useLocation } from 'react-router-dom'
import ChatSwiper from '../../Messenger/components/ChatSwiper'
import ChatArea from '../../Messenger/components/ChatArea'
import { io } from 'socket.io-client'
import { useLazyGetMessagesQuery } from '../../../Redux/Services/ChatPageApis'
import { useSelector } from 'react-redux'

const socket = io('https://api-beta.carvonix.com/socket.io/?EIO=4&transport=websocket');

const MainChatPage = () => {

    useEffect(() => {
        if (socket.connected) {
            console.log('already connected');
        }

        socket.on('connect', () => {
            console.log('connected now');
        });

        socket.on('connect_error', (error) => {
            console.error('Connection Error:', error);
        });

        return () => {
            socket.off('connect_error');
        };
    }, [socket]);

    const Location = useLocation();
    const passedState = Location?.state?.profileData
    const [messages, setMessages] = useState([]);
    const [fetchMessages] = useLazyGetMessagesQuery()
    const currentUser = useSelector((state) => state.auth.user);

    const getUserMessages = async () => {
        const body = {
            myId: currentUser._id,
            receiverId: passedState?.user?._id || passedState?._id,
        };
        try {
            const response = await fetchMessages(body).unwrap();
            setMessages(response.data.docs);
        } catch (error) {
            console.log('error', error);
        }
    };

    useEffect(() => {
        getUserMessages()
    }, [])

    return (
        < div >
            <div className='max-w-7xl flex md:gap-1 mx-auto'>
                <div>
                    <SideBar />
                </div>
                {/* <div className=' flex mt-20 w-full md:w-[82%] lg:w-[60%] border-r border-[#323334] flex-col text-white'>
                    <div className='flex items-center p-4 border-b border-[#323334]'>
                        <Link to='/messenger'>
                            <button className='cursor-pointer'>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className='cursor-pointer'><g id="chevron-left"><g id="arrow-down"><path id="Path 3" d="M14 6L8 12L14 18" stroke="white" stroke-linecap="round"></path></g></g></svg>
                            </button>
                        </Link>
                        <div className='flex w-full items-center justify-center gap-2'>
                            <Link className='cursor-pointer flex items-center gap-2' to={`/profile/${passedState?._id}`}>
                                <img src={passedState?.profileImage || passedState?.user?.profileImage || DefaultUser} alt="" className='h-8 w-8 rounded-full' />
                                <h1>{passedState?.username || passedState?.user?.username}</h1>
                            </Link>
                        </div>
                    </div>

                    <div className=' h-full no-scrollbar overflow-scroll overflow-x-hidden w-full mt-4 p-6 '>
                        <div className=' mx-auto w-[40%]  flex flex-col gap-1 items-center justify-center'>
                            <img src={passedState?.profileImage || passedState?.user?.profileImage || DefaultUser} alt="" className='h-22 w-22 rounded-full' />
                            <div className='flex items-center text-xs gap-0.5 mt-2'>
                                <div className='flex flex-col items-center'>
                                    <p>{passedState?.user?.followerCount}</p>
                                    Followers</div>
                                <div className='rotate-90 bg-white h-0.5 w-5'></div>
                                <div className='flex flex-col items-center'>
                                    <p>{passedState?.user?.postCount}</p>
                                    Posts</div>
                            </div>
                            <div className='mt-1 text-2xl'>
                                <h1>{passedState?.username || passedState?.user?.username}</h1>
                            </div>
                            <div className='flex items-center gap-1 opacity-60'>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8 14.5C8 14.5 12 10.3 12 6.5C12 4.29086 10.2091 2.5 8 2.5C5.79086 2.5 4 4.29086 4 6.5C4 10.3 8 14.5 8 14.5Z" stroke="#8E8E93"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M7.99967 7.16536C8.36786 7.16536 8.66634 6.86689 8.66634 6.4987C8.66634 6.13051 8.36786 5.83203 7.99967 5.83203C7.63148 5.83203 7.33301 6.13051 7.33301 6.4987C7.33301 6.86689 7.63148 7.16536 7.99967 7.16536Z" stroke="#8E8E93"></path></svg>
                                <p className='text-sm'>
                                    {passedState?.location?.city},{passedState?.location?.state} || {passedState?.user?.location?.city},{passedState?.user?.location?.state}
                                </p>                            </div>
                            <Link to={`/profile/${passedState?._id}`}>
                                <button className='cursor-pointer text-sm bg-[#212225] px-3 rounded mt-2'>View Profile</button>
                            </Link>
                        </div>
                        <div className='flex flex-col-reverse gap-6 justify-end  '>
                            {messages?.map((data, index) => {
                                return <div className={data?.senderId === myData?._id ? 'w-full flex flex-col items-end gap-1' : 'w-full flex flex-col gap-1'}>
                                    <div>
                                        <img src={data?.sender?.profileImage} alt="" className='rounded-full h-8 w-8' />
                                    </div>
                                    <div key={index} className={data?.senderId === myData?._id ? 'w-fit p-2 rounded-xl bg-blue-500 mr-4' : 'ml-4 w-fit p-2 rounded-xl bg-[#323334]'}> {data?.messageContent}</div>
                                </div>
                            })}
                        </div>
                    </div>

                    <div className='w-[95%] mb-6 pb-6 px-2 pt-2 mx-auto border border-[#323334] rounded-lg flex items-center'>
                        <input type="text" className='outline-none h-full w-full' placeholder='Add a message' />
                        <button className=" cursor-pointer" >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M20.5622 11.1069C21.3031 11.4744 21.3031 12.5311 20.5622 12.8986L4.44436 20.8936C3.77965 21.2233 3 20.7397 3 19.9977V14.0013L12 12.0013L3 9.79564L3 4.00781C3 3.26582 3.77966 2.78225 4.44437 3.11197L20.5622 11.1069Z" fill="#8E8E93"></path></svg>
                        </button>
                    </div>
                </div> */}

                <div className='flex mt-20 w-full md:w-[82%] lg:w-[60%] border-r border-[#323334] flex-col text-white h-[calc(100vh+13rem)]'>
                    <div className='flex items-center p-4 border-b border-[#323334]'>
                        <Link to='/messenger'>
                            <button className='cursor-pointer'>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className='cursor-pointer'><g id="chevron-left"><g id="arrow-down"><path id="Path 3" d="M14 6L8 12L14 18" stroke="white" strokeLinecap="round"></path></g></g></svg>
                            </button>
                        </Link>
                        <div className='flex w-full items-center justify-center gap-2'>
                            <Link className='cursor-pointer flex items-center gap-2' to={`/profile/${passedState?._id}`}>
                                <img src={passedState?.profileImage || passedState?.user?.profileImage || DefaultUser} alt="" className='h-8 w-8 rounded-full' />
                                <h1>{passedState?.username || passedState?.user?.username}</h1>
                            </Link>
                        </div>
                    </div>

                    <div className='h-full no-scrollbar overflow-y-auto w-full mt-4 p-6'>
                        <div className=' mx-auto w-[40%]  flex flex-col gap-1 items-center justify-center'>
                            <img src={passedState?.profileImage || passedState?.user?.profileImage || DefaultUser} alt="" className='h-22 w-22 rounded-lg' />
                            <div className='flex items-center text-xs gap-0.5 mt-2'>
                                <div className='flex flex-col items-center'>
                                    <p>{passedState?.user?.followerCount}</p>
                                    Followers</div>
                                <div className='rotate-90 bg-white h-0.5 w-5'></div>
                                <div className='flex flex-col items-center'>
                                    <p>{passedState?.user?.postCount}</p>
                                    Posts</div>
                            </div>
                            <div className='mt-1 text-2xl'>
                                <h1>{passedState?.username || passedState?.user?.username}</h1>
                            </div>
                            <div className='flex items-center gap-1 opacity-60'>
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M8 14.5C8 14.5 12 10.3 12 6.5C12 4.29086 10.2091 2.5 8 2.5C5.79086 2.5 4 4.29086 4 6.5C4 10.3 8 14.5 8 14.5Z" stroke="#8E8E93"></path><path fillRule="evenodd" clipRule="evenodd" d="M7.99967 7.16536C8.36786 7.16536 8.66634 6.86689 8.66634 6.4987C8.66634 6.13051 8.36786 5.83203 7.99967 5.83203C7.63148 5.83203 7.33301 6.13051 7.33301 6.4987C7.33301 6.86689 7.63148 7.16536 7.99967 7.16536Z" stroke="#8E8E93"></path></svg>
                                <p className='text-sm'>
                                    {passedState?.location?.city},{passedState?.location?.state} || {passedState?.user?.location?.city},{passedState?.user?.location?.state}
                                </p>                            </div>
                            <Link to={`/profile/${passedState?._id || passedState?.user?._id}`}>
                                <button className='cursor-pointer text-sm bg-[#212225] px-3 rounded mt-2'>View Profile</button>
                            </Link>
                        </div>
                        <div className='flex flex-col-reverse gap-6 justify-end  '>
                            {messages?.map((data, index) => {
                                return <div key={index} className={data?.senderId === currentUser?._id ? 'w-full flex flex-col items-end gap-1' : 'w-full flex flex-col gap-1'}>
                                    <div>
                                        <img src={data?.sender?.profileImage} alt="" className='rounded-full h-8 w-8' />
                                    </div>
                                    <div key={index} className={data?.senderId === currentUser?._id ? 'w-fit p-2 rounded-xl bg-blue-500 mr-4' : 'ml-4 w-fit p-2 rounded-xl bg-[#323334]'}> {data?.messageContent}</div>
                                </div>
                            })}
                        </div>
                    </div>

                    <div className='w-[95%] mb-6 pb-6 px-2 pt-2 mx-auto border border-[#323334] rounded-lg flex items-center'>
                        <input type="text" className='outline-none h-full w-full' placeholder='Add a message' />
                        <button className=" cursor-pointer" >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M20.5622 11.1069C21.3031 11.4744 21.3031 12.5311 20.5622 12.8986L4.44436 20.8936C3.77965 21.2233 3 20.7397 3 19.9977V14.0013L12 12.0013L3 9.79564L3 4.00781C3 3.26582 3.77966 2.78225 4.44437 3.11197L20.5622 11.1069Z" fill="#8E8E93"></path></svg>
                        </button>
                    </div>
                </div>

                <div className='hidden mx-auto lg:block mt-20 text-white w-[30%] p-2'>
                    <ChatSwiper spv={4} spv1={3} spv2={4} />
                    <ChatArea />
                </div>
            </div>
        </div >
    )
}

export default MainChatPage
