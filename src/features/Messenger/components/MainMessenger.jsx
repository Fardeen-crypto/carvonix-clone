import React, { useState } from 'react'
import SideBar from '../../../components/common/SideBar'
import Edit from '../../../assets/images/edittt.svg'
import ChatSwiper from './ChatSwiper'
import ChatArea from './ChatArea'
import Modal from '../../../components/common/Modal'
import ModalContent from './ModalContent'
import { Link } from 'react-router-dom'
const MainMessenger = () => {
    const [openModal, setOpenModal] = useState(false)

    const setModal = () => {
        setOpenModal(true)
    }

    return (
        <div>
            {openModal &&
                <Modal setOpenModal={setOpenModal} >
                    <ModalContent />
                </Modal>
            }
            <div className='max-w-7xl flex md:gap-1 mx-auto'>
                <div>
                    <SideBar />
                </div>
                <div className='flex mt-20 w-full md:w-[82%] lg:w-[60%] lg:border-r border-[#323334] flex-col text-white'>
                    <div className='flex justify-between items-center py-3 px-5'>
                        <Link to='/home'>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className='cursor-pointer'><g id="chevron-left"><g id="arrow-down"><path id="Path 3" d="M14 6L8 12L14 18" stroke="white" stroke-linecap="round"></path></g></g></svg>
                        </Link>
                        <h1 className='text-sm font-semibold'>Messenger</h1>
                        <img onClick={setModal} src={Edit} alt="" className='h-6 w-6 cursor-pointer' />
                    </div>
                    <div className='w-full h-px bg-[#323334]'></div>
                    <div className='p-4'>
                        <ChatSwiper spv={3.25} spv1={7.25} spv2={9.25} />
                    </div>
                    <div>
                        <ChatArea />
                    </div>
                </div>
            </div>
        </div >

    )
}

export default MainMessenger
