import React, { useEffect, useState } from 'react'
import SideBar from '../../../components/common/SideBar'
import { DefaultUser } from '../../../defaultImages';
import Gif from '../../../assets/images/loading-gif.gif'
import Garage from './Garage';
import { useLazyGetEventsQuery, useLazyGetLeaderBoardQuery } from '../../../Redux/Services/GaragePageApis';

const MainGarage = () => {
    const [activeLink, setActiveLink] = useState("Garage")
    const [xpPoint, setXpPoint] = useState()
    const [events, setEvents] = useState()
    const [eventLoading, setEventLoading] = useState(true)
    const [fetchLeaderBoard] = useLazyGetLeaderBoardQuery()
    const [fetchEvents] = useLazyGetEventsQuery()
    const setLink = (linkName) => {
        setActiveLink(linkName);
    }

    const GetLeaderBoard = async () => {
        try {
            const response = await fetchLeaderBoard().unwrap()
            setXpPoint(response.data.docs)
            setEventLoading(false)
        } catch (error) {
            console.log('error', error)
        }
    }

    const GetEvents = async () => {
        try {
            setEventLoading(true)
            const response = await fetchEvents().unwrap()
            setEvents(response?.data)
            setEventLoading(false)
        } catch (error) {
            console.log('error', error)
        }
    }

    return (
        <div>
            <div className='max-w-7xl flex md:gap-1 mx-auto'>
                <div>
                    <SideBar />
                </div>
                <div className='flex  w-full md:ml-10 md:w-[50%] flex-col mt-20  text-white'>
                    <div className='bg-[#18191a] mt-12 rounded-t-xl border-b border-[#323334]'>
                        <ul className='flex justify-around text-center h-full '>
                            <li onClick={() => setLink('Garage')} className={activeLink === "Garage" ? 'event-link ' : 'non-event-link'}>Garage</li>
                            <li onClick={() => { setLink('Leaderboard'); GetLeaderBoard(); }} className={activeLink === "Leaderboard" ? 'event-link ' : 'non-event-link'}>Leaderboard</li>
                            <li onClick={() => { setLink('Events'); GetEvents(); }} className={activeLink === "Events" ? 'event-link ' : 'non-event-link'}>Events</li>
                        </ul>
                    </div>

                    {activeLink === "Garage" && <Garage />}

                    {activeLink === "Leaderboard" &&
                        <div className='bg-[#18191a] mt-6'>
                            {eventLoading ? <div className='w-full h-screen flex items-center justify-center'><img src={Gif} className='h-10 w-10' /></div> :
                                xpPoint?.map((data, index) => {
                                    return <div key={index} className='w-full p-2 flex items-center justify-between font-semibold'>
                                        <div className='flex items-center gap-3 w-[50%]'>
                                            <div>{index + 1}</div>
                                            <div className='flex items-center gap-1'>
                                                <img src={data?.profileImage || DefaultUser} alt="image" className='rounded-full h-8' />
                                                <h1>{data?.username}</h1>
                                            </div>
                                        </div>
                                        <div
                                            className={`w-[50%] flex justify-end ${index === 0
                                                ? 'bg-[linear-gradient(90deg,rgb(24,25,26)_0%,rgb(64,55,21)_50%,rgb(104,92,46)_100%)]'
                                                : index === 1
                                                    ? 'bg-[linear-gradient(90deg,rgb(24,25,26)_0%,rgb(55,57,59)_50%,rgb(95,100,102)_100%)]'
                                                    : index === 2
                                                        ? 'bg-[linear-gradient(90deg,rgb(24,25,26)_0%,rgb(64,52,41)_50%,rgb(80,67,55)_100%)]'
                                                        : ''
                                                }`}
                                        >
                                            <p>{data?.XP_point}</p>
                                        </div>
                                    </div>
                                })
                            }
                        </div>}

                    {activeLink === "Events" && <div>
                        {eventLoading ? <div className='w-full h-screen flex items-center justify-center'><img src={Gif} className='h-10 w-10' /></div> :
                            events?.totalDocs === 0 && <div className='flex flex-col items-center gap-2 h-40'>
                                <i className=" text-white text-xl mt-4 fa-2x fa-solid fa-ban opacity-70"></i>
                                <h1 className='text-xl font-light'>No Event Found</h1>
                            </div>
                        }

                    </div>}
                </div>
            </div>
        </div >
    )
}

export default MainGarage
