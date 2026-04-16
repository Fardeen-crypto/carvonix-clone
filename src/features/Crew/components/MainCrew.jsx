import React from 'react'
import SideBar from '../../../components/common/SideBar'
import Categories from './Categories'
import Recommended from './Recommended'
import CrewSwiper from './CrewSwiper'
import SearchCrew from './SearchCrew'

const MainCrew = () => {
    return (
        <div>
            <div className='max-w-7xl flex md:gap-1 mx-auto md:mt-10'>
                <div>
                    <SideBar />
                </div>
                <div className=' w-full md:w-[65%] lg:w-[81%] '>
                    <div className='text-white  flex mt-20 md:mt-14 xl:mt-8 w-full  flex-col relative md:border-r md:p-6 lg:w-[75%] border-[rgb(50_51_52)]'>
                        <div className='hidden md:block my-2'>
                            <CrewSwiper />
                        </div>
                        <div className=' flex flex-col md:mt-4 items-center justify-center'>
                            <h1 className='text-4xl font-bold'>Find Your Crew</h1>
                            <h2 className='text-lg'>Connect, Share, Collaborate</h2>
                            <div className='flex items-center md:w-full mt-4 gap-2'>
                                <div className='bg-[#212225] rounded-2xl items-center px-1.5 py-1.5 flex gap-2'>
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#0FAE3C"></circle><path fill-rule="evenodd" clip-rule="evenodd" d="M9 14.25C9 14.25 12.5 10.575 12.5 7.25C12.5 5.317 10.933 3.75 9 3.75C7.067 3.75 5.5 5.317 5.5 7.25C5.5 10.575 9 14.25 9 14.25Z" stroke="white"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M9.00033 7.83268C9.32249 7.83268 9.58366 7.57152 9.58366 7.24935C9.58366 6.92718 9.32249 6.66602 9.00033 6.66602C8.67816 6.66602 8.41699 6.92718 8.41699 7.24935C8.41699 7.57152 8.67816 7.83268 9.00033 7.83268Z" stroke="white"></path></svg>
                                    <h1 className='text-sm'>Near you</h1>
                                </div>
                                <div className='bg-[#212225] rounded-2xl items-center px-1.5 py-1.5 flex gap-2'>
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#FFA901"></circle><path d="M3.75 11.9173L7.25 8.41732L9.58333 10.7507L14.25 6.08398" stroke="white" stroke-linecap="round" stroke-linejoin="round"></path><path d="M14.25 7.83398V6.08398H12.5" stroke="white" stroke-linecap="round"></path></svg>
                                    <h1 className='text-sm'>Recommended</h1>
                                </div>
                            </div>
                            <SearchCrew />
                        </div>
                        <div className='mt-6 p-3'>
                            <Categories />
                        </div>
                        <div className=' p-3'>
                            <Recommended />
                        </div>
                    </div>
                    {/* <div className='hidden lg:block flex-1 text-white mt-20 md:mt-14 xl:mt-8 '>
                        iam side container
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default MainCrew
