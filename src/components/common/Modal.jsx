import React, { useState } from 'react'
import '../../App.css'

const Modal = ({ children, setOpenModal }) => {
    const closeModal = () => {
        setOpenModal(false)
    }

    return (
        <div className='fixed z-70 md:top-17 w-full h-screen bg-[rgba(24,25,26,.812)] flex justify-center items-center'>
            <div className='fixed no-scrollbar overflow-scroll overflow-x-hidden rounded-lg bg-[#121313] h-screen lg:h-144 lg:my-3 w-full z-80 text-white md:w-120 md:top-0'>
                <div className='w-full p-4 flex justify-end'><i onClick={closeModal} className="fa-solid fa-xmark text-xl cursor-pointer"></i></div>
                {children}
            </div>
        </div>
    )
}

export default Modal
