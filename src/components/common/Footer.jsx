import React from 'react'
import Image from '../ui/Image'
import { Logo, Appstore, Playstore } from '../../defaultImages'

const Footer = () => {
    return (
        <div className=' w-full  bottom-0 z-50 '>

            <div className=' w-full bg-[#18191a]'>
                <div className='max-w-5xl mx-auto text-white px-2 lg:flex lg:items-center lg:justify-between'>
                    <div className=' px-5 py-6'>
                        <Image src={Logo} alt="" className='filter brightness-0 invert h-5' />
                        <div className='mt-3 flex gap-2 items-center'>
                            <i className="text-white text-sm opacity-60 fa-regular fa-envelope"></i>
                            <p className='text-lg'>support@carvonix.com</p>
                        </div>
                        <div className='flex gap-2 items-center'>
                            <i className="text-white text-sm opacity-60 fa-solid fa-phone"></i>
                            <p className='text-lg'>+1 801-631-5755</p>
                        </div>
                    </div>

                    <div className=' px-5 py-6 h-40 mt-6 '>
                        <h1 className='font-semibold text-2xl'>Download the app</h1>
                        <div className='mt-1.5 flex items-center gap-4'>
                            <Image src={Appstore} alt="Get on App Store" className='cursor-pointer' />
                            <Image src={Playstore} alt="Get on  play store" className='cursor-pointer' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-full bg-[#121313]  '>
                <div className='max-w-5xl mx-auto text-white px-4 py-8 md:py-6 md:flex md:items-center md:justify-around'>
                    <p className='text-center opacity-60 text-xs'>© 2025 CARVONIX. All Rights Reserved.</p>
                    <div className='mt-3 flex gap-4 items-center justify-center'>
                        <p className='opacity-60 text-base md:text-xs'>Terms of use</p>
                        <p className='opacity-60 text-base md:text-xs'>Privacy Policy</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
