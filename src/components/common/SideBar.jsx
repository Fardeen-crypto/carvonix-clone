import React from 'react'
import { Sidebar1, Sidebar2, Sidebar3, Sidebar4, Sidebar5, Sidebar6, Sidebar7, Sidebar8 } from '../../defaultImages'
import Image from '../ui/Image'
import { NavLink } from 'react-router-dom'
import '../../App.css'
import { useSelector } from 'react-redux'

const SideBar = () => {
    const currentUser = useSelector((state) => state.auth.user);
    const setActiveClass = ({ isActive }) => (isActive ? 'active-sidebar' : "non-active-sidebar");
    const myData = currentUser;

    return (
        <aside className='sticky top-3 hidden text-[#8e8e93] w-32.5 lg:w-45  md:flex flex-col gap-4 md:gap-6 items-center lg:items-start  border-r border-[#323334] p-4 pt-24 min-h-screen '>
            <NavLink to='/home' className={setActiveClass} >
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar1} className='h-5' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Home</button>
                </div>
            </NavLink>

            <NavLink to='/home' className={setActiveClass}>
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar2} className='h-5' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Explore</button>
                </div>
            </NavLink>

            <NavLink to='/crews/all' className={setActiveClass}>
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar3} className='h-4' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Crews</button>
                </div>
            </NavLink>

            <NavLink to='/messenger' className={setActiveClass}>
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar4} className='h-4' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Messenger</button>
                </div>
            </NavLink>

            <NavLink to='/home' className={setActiveClass}>
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar5} className='h-4' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Help Center</button>
                </div>
            </NavLink>

            <NavLink to='/public-garage' className={setActiveClass} >
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar6} className='h-5' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Public Garage</button>
                </div>
            </NavLink>

            <NavLink to={`/profile/${myData._id}`} className={setActiveClass} >
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar7} className='h-5' />
                    <button className='text-base lg:text-lg md:hidden lg:block cursor-pointer'>Profile</button>
                </div>
            </NavLink>

            <NavLink to='/home' className={setActiveClass} >
                <div className='flex flex-row gap-2 items-center justify-start'>
                    <Image src={Sidebar8} className='h-5' />
                    <button className='text-base lg:text-lg md:hidden lg:block transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Shop</button>
                </div>
            </NavLink>
        </aside>


    )
}

export default SideBar
