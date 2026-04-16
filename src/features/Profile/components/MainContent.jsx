import { useState } from 'react'
import Image from '../../../components/ui/Image'
import BgImage from '../../../assets/images/ProfileDefaultBackground.png'
import Def from '../../../assets/images/defaultImage.png'
import Vehicles from './Vehicles'
import Crews from './Crews'
import Posts from './Posts'
import '../../../App.css'
import SideBar from '../../../components/common/SideBar'
import Modal from '../../../components/common/Modal'
import { Link, useParams } from 'react-router-dom'
import Gif from '../../../assets/images/loading-gif.gif'
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Followers from './Followers'
import Following from './Following'
import Followed from './Followed'
import { useSelector } from 'react-redux'
import { ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useGetProfileQuery } from '../../../Redux/Services/ProfilePageApis'
import FollowButton from './FollowButton'

const MainContent = () => {
    const { _id } = useParams();
    const { data: profile, isLoading } = useGetProfileQuery(_id)
    const [activeLink, setActiveLink] = useState("link1" && "Followers")
    const [openModal, setOpenModal] = useState(false)

    const setLink = (linkName) => {
        setActiveLink(linkName);
    }

    const closeModal = () => {
        setOpenModal(false)
    }

    const currentUser = useSelector((state) => state.auth.user);
    const parsedData = currentUser

    const setModal = () => {
        setOpenModal(true)
    }

    return (
        <div>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
                transition={Bounce}
            />
            {openModal &&
                <Modal _id={_id} setOpenModal={setOpenModal}>
                    <div>
                        <div className='text-sm bg-[#18191a] rounded-t-lg border-b border-[#323334]'>
                            <ul className='flex justify-around text-center h-full '>
                                <li onClick={() => setLink('Followers')} className={activeLink === "Followers" ? 'active-link ' : 'non-active-link'}>Followers</li>
                                <li onClick={() => setLink('Following')} className={activeLink === "Following" ? 'active-link ' : 'non-active-link'}>Following</li>
                                <li onClick={() => setLink('Followed')} className={activeLink === "Followed" ? 'active-link' : 'non-active-link'}>Followed Vehicles</li>
                            </ul>
                        </div>
                        {activeLink === "Followers" && <Followers _id={_id} closeModal={closeModal} />}
                        {activeLink === "Following" && <Following _id={_id} closeModal={closeModal} />}
                        {activeLink === "Followed" && <Followed _id={_id} closeModal={closeModal} />}
                    </div>
                </Modal>
            }
            <div className='max-w-7xl flex md:gap-1 mx-auto'>
                <div>
                    <SideBar />
                </div>
                <div className='flex flex-1 flex-col mt-20 lg:mt-0'>
                    <div className='relative w-full  h-full md:px-6 lg:px-10'>
                        <div className='w-full'>
                            <Image
                                src={profile?.data?.user?.profileBanner || BgImage}
                                className='object-cover bg-center w-full h-50 md:h-60 lg:h-130'
                                alt="Profile Banner"
                            />
                        </div>
                        {isLoading ? null : <div className='md:hidden absolute -top-3  w-full flex justify-between items-center p-4  text-white text-xs text-center'>
                            <Link to='/user'>
                                <div className='text-xl cursor-pointer'>
                                    &larr;
                                </div>
                            </Link>
                            <div>
                                <h1 className='text-sm font-semibold'>{profile?.data?.user?.firstName} {profile?.data?.user?.lastName}</h1>
                            </div>
                            <div>
                                <i className="fa-solid fa-ellipsis"></i>
                            </div>
                        </div>}

                        {isLoading ? null : <div className='absolute top-35 md:top-41 lg:top-90 md:right-15 lg:right-20 w-full flex items-center p-4 justify-end lg:gap-4 text-white text-xs text-center'>
                            <div onClick={() => {
                                setModal();
                            }} className='cursor-pointer'><h1 className='text-sm md:text-base lg:text-xl font-bold'>{profile?.data?.user?.followerCount}</h1><h2 className='md:text-base md:font-semibold'>Followers</h2></div>
                            <div className='bg-gray-500 h-px w-8 lg:w-12 rotate-90 '></div>
                            <div className='cursor-pointer'><h1 className='text-sm md:text-base lg:text-xl font-bold'>{profile?.data?.user?.postCount}</h1><h2 className='md:text-base md:font-semibold'>Posts</h2></div>
                            <div className='bg-gray-500 h-px w-8 lg:w-12 rotate-90 '></div>
                            <div className='cursor-pointer'><h1 className='text-sm md:text-base lg:text-xl font-bold'>{profile?.data?.user?.buildsCount}</h1><h2 className='md:text-base md:font-semibold'>Vehicles</h2></div>
                        </div>
                        }

                        <div className='bg-[#18191a]  flex flex-col gap-6 pt-4 w-full lg:absolute lg:top-108  lg:mx-auto lg:w-[90%] md:rounded-lg border-b border-gray-600 '>
                            <div className='lg:flex items-center gap-6 px-2 xl:gap-0'>
                                <div className='lg:ml-6 lg:mt-4 w-fit absolute lg:static md:top-47 top-37 h-fit bg-[#121313] rounded-lg'>
                                    {isLoading ? <Skeleton animation="wave" variant="rectangular" width="6rem" height="6rem" /> : <Image src={profile?.data?.user?.profileImage || Def} className=' object-center h-24 w-24 lg:h-28 lg:w-34 rounded-lg' />}
                                </div>
                                <div className='flex flex-col-reverse xl:ml-8 md:flex-row md:justify-between  mt-2 md:mt-8 lg:mt-0 lg:mb-12 lg:w-full'>
                                    <div>
                                        {isLoading ? <Skeleton animation="wave" width="13rem" variant="text" sx={{ fontSize: '1rem' }} /> : <h1 className='text-white text-lg lg:text-2xl'>{profile?.data?.user?.firstName} {profile?.data?.user?.lastName}</h1>}
                                        <div className='mt-2 flex gap-4 items-center'>
                                            {isLoading ? <Skeleton animation="wave" width="5rem" variant="text" sx={{ fontSize: '1rem' }} /> : <h1 className='text-white'>{profile?.data?.user?.username}</h1>}
                                            {isLoading ? <Skeleton animation="wave" width="7rem" variant="text" sx={{ fontSize: '1rem' }} /> : <p className='cursor-pointer hover:opacity-100 text-xs text-white opacity-60'>
                                                <i className="fa-solid mr-1 fa-location-dot"></i>
                                                {profile?.data?.user?.location.name}</p>}
                                        </div>
                                        <div className='text-white text-sm mt-2 w-full '>{profile?.data?.user?.bio}</div>
                                    </div>
                                    <div className='flex gap-2 lg:mt-2 lg:mr-4 justify-end '>
                                        {_id === parsedData.id ?
                                            <div>
                                                <i className="fa-solid fa-ellipsis text-white"></i>
                                            </div>
                                            :
                                            <>
                                                <Link to={`/view-chat/${_id}`} state={{ profileData: profile?.data?.user }} >
                                                    <button className='md:flex md:items-center md:gap-1 cursor-pointer px-4 py-0.5 bg-blue-500 hover:bg-blue-600 text-white  md:px-6 md:h-8  rounded-lg'>
                                                        <div className='hidden md:block'> <i className="hidden fa-regular fa-message"></i></div>
                                                        <p> Chat</p>
                                                    </button>
                                                </Link>
                                                {profile && <FollowButton _id={_id} isFollowed={profile?.data?.user?.isFollowed} />}
                                            </>
                                        }
                                    </div>
                                </div>
                            </div>


                            <div className=' h-full w-full flex justify-between text-sm text-white'>
                                <a href="#Vehicles" onClick={() => setLink('link1')} className={activeLink === "link1" ? 'active-link md:rounded-bl' : 'non-active-link'}>Garage</a>
                                <a href="#Crews" onClick={() => setLink('link2')} className={activeLink === "link2" ? 'active-link' : 'non-active-link'}>Crews</a>
                                <a href="#Posts" onClick={() => setLink('link3')} className={activeLink === "link3" ? 'active-link md:rounded-br' : 'non-active-link'}>Posts</a>
                            </div>
                        </div>
                        {isLoading ? <div className='h-screen flex items-center justify-center'>
                            <img src={Gif} alt="" className='h-10' />
                        </div>
                            :
                            <div className='flex flex-col 2xl:gap-10 2xl:mt-30'>
                                <Vehicles pageId='Vehicles' _id={_id} />
                                <Crews pageId='Crews' _id={_id} />
                                <Posts pageId='Posts' _id={_id} />
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainContent
