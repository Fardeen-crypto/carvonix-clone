import React, { useState } from 'react'
import Logo from '../../assets/images/logo-carvonix.svg'
import Button from '../ui/Button'
import Image from '../ui/Image'
import { Link } from 'react-router-dom'
import Shop from '../../assets/images/shop-icon.svg'
import { DefaultUser, Sidebar1, Sidebar2, Sidebar3, Sidebar4, Sidebar5, Sidebar6, Sidebar7, Sidebar8 } from '../../defaultImages'
import DropDown from '../common/DropDown'
import { NavLink } from 'react-router-dom'
import Door from '../../assets/images/logout.svg'
import { useDispatch, useSelector } from 'react-redux'
import { useGetLogOutMutation } from '../../Redux/Services/NavBarApis'
import { UserlogOut } from '../../Redux/Login/LoginSlice'

const Navbar = () => {
    const [menuBar, setMenuBar] = useState(false)

    const setMenu = () => {
        setMenuBar(!menuBar)
    }

    const currentUser = useSelector((state) => state.auth.user);
    const currentToken = useSelector((state) => state.auth.token)
    const dispatch = useDispatch()
    const tokens = currentToken
    const myData = currentUser
    const [getLogOut] = useGetLogOutMutation()

    const handleLogout = async () => {
        try {
            const res = await getLogOut(tokens.refreshToken);
            console.log('res', res)
            dispatch(UserlogOut({
                user: null,
                token: null
            }))

        } catch (error) {
            console.log('error', error)
        }
    }

    const setActiveClass = ({ isActive }) => (isActive && 'active-sidebar');

    return (
        <>
            <div className='top-0 left-0 right-0 w-full bg-[#18191a] z-60 fixed'>
                <div
                    className={`${tokens?.accessToken
                        ? 'max-w-5xl mx-auto py-7 px-6 md:py-5 md:px-12 xl:px-0 xl:py-2'
                        : 'max-w-5xl mx-auto py-4 px-4'
                        } flex justify-between items-center`}
                >
                    <Image src={Logo} alt="" className='h-3.5 sm:h-5 md:h-7 ' />
                    {tokens?.accessToken ?
                        <div id='buttons' className='flex justify-between gap-x-7 md:gap-x-10 items-center'>
                            <Image src={Shop} className='h-5.5 md:h-8 cursor-pointer' />
                            <div className='md:flex items-center gap-4 hidden'>
                                <h1 className='text-xs text-white'>{myData?.firstName} {myData?.lastName}</h1>
                                <DropDown icon={<img className='cursor-pointer h-12 border border-white rounded-full' src={myData?.profileImage || DefaultUser} alt=""></img>}>
                                    <div className='p-2 flex flex-col gap-2'>
                                        <Link className='flex items-center gap-2' to={`/profile/${myData?._id}`}>
                                            <img className='cursor-pointer h-6 border border-white rounded-full' src={myData?.profileImage || DefaultUser} alt=""></img>
                                            <h1 className='text-white'>Profile</h1>
                                        </Link>
                                        <button onClick={handleLogout} className='cursor-pointer flex items-center gap-2 text-white'>
                                            <img src={Door} alt="" />
                                            Log Out
                                        </button>
                                    </div>
                                </DropDown>
                            </div>
                            <div className='md:hidden'>
                                {menuBar ? <i onClick={setMenu} className="text-white fa-solid fa-xmark cursor-pointer"></i> : <i onClick={setMenu} className="cursor-pointer text-white fa-solid fa-bars"></i>}
                            </div>

                        </div>
                        :
                        <div id="buttons" className='flex gap-1 lg:gap-4'>
                            <Image src={Shop} className='h-5.5 md:h-8 cursor-pointer' />
                            <Link to='/login'>
                                <Button className='active:scale-95 text-white text-xs cursor-pointer border hover:bg-black border-blue-500 py-2 px-3 lg:px-6 rounded-2xl'>Login</Button>
                            </Link>

                            <Link to='/SignUp'>
                                <Button className='active:scale-95 text-white text-xs cursor-pointer border border-blue-700 py-2 px-3 lg:px-5 rounded-2xl hover:bg-blue-400 bg-blue-600'>Sign Up</Button>
                            </Link>
                        </div>}
                </div>
            </div>

            {menuBar && <div className='fixed z-10 top-17 left-0  md:hidden text-[#8e8e93] flex flex-col gap-6 items-start w-[80%] p-4 pt-6 min-h-screen bg-[#121313] '>
                <NavLink to='/home' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar1} className='h-5' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Home</button>
                    </div>
                </NavLink>

                <NavLink to='/home' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar2} className='h-5' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Explore</button>
                    </div>
                </NavLink>

                <NavLink to='/crews/all' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar3} className='h-4' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Crews</button>
                    </div>
                </NavLink>

                <NavLink to='/messenger' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar4} className='h-4' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Messenger</button>
                    </div>
                </NavLink>

                <NavLink to='/home' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar5} className='h-4' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Help Center</button>
                    </div>
                </NavLink>

                <NavLink to='/public-garage' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar6} className='h-5' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Public Garage</button>
                    </div>
                </NavLink>

                <NavLink to={`/profile/${myData._id}`} className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar7} className='h-5' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Profile</button>
                    </div>
                </NavLink>

                <NavLink to='/home' className={setActiveClass}>
                    <div className='flex flex-row gap-2 items-center justify-start'>
                        <Image src={Sidebar8} className='h-5' />
                        <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Shop</button>
                    </div>
                </NavLink>

                <div onClick={handleLogout} className='flex flex-row gap-2 items-center justify-start'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                        <path d="M4 7C4 5.067 5.567 3.5 7.5 3.5L16.5 3.5C18.433 3.5 20 5.067 20 7V7C20 8.933 18.433 10.5 16.5 10.5L7.5 10.5C5.567 10.5 4 8.933 4 7V7Z" stroke="#8E8E93" />
                        <path d="M20 18C20 19.933 18.433 21.5 16.5 21.5L7.5 21.5C5.567 21.5 4 19.933 4 18V18C4 16.067 5.567 14.5 7.5 14.5L16.5 14.5C18.433 14.5 20 16.067 20 18V18Z" stroke="#8E8E93" />
                        <circle cx="16.5" cy="18" r="0.5" stroke="#8E8E93" />
                        <circle cx="7.5" cy="7" r="0.5" stroke="#8E8E93" />
                    </svg>
                    <button className='text-base transition-all duration-300 ease-in-out hover:text-white cursor-pointer'>Log Out</button>
                </div>
            </div>}
        </>
    )


}

export default Navbar
