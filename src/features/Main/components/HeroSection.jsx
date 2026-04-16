import React from 'react'
import { Vid, Appstore, Playstore } from '../../../defaultImages'
import Video from '../../../components/ui/Video'
import Image from '../../../components/ui/Image'
import Typography from '../../../components/typography/Typography'


const HeroSection = () => {
    return (
        <div className='w-full text-white bg-[#19191d] py-6'>
            <div className='max-w-5xl mx-auto lg:flex lg:flex-row-reverse items-center lg:mt-25'>
                <div className='lg:w-1/2'>
                    <Video src={Vid} className='h-60 mx-auto md:h-full' />
                </div>
                <div className='px-4 lg:w-1/2'>
                    <h1 className=' text-2xl font-bold leading-normal '>
                        Go beyond this page and unlock the Ultimate Social Media Experience with Carvonix! Earn Exclusive Rewards, Discounts, and CX Points!
                    </h1>
                    <h1 className='mt-2 text-blue-500 text-2xl font-bold'>
                        Sign up today and download the App for Free!
                    </h1>
                    <Typography variant='p' className='lg:text-start hidden md:flex text-center mt-4 '>You're just scratching the surface! This page gives you just a taste of the Exciting Features, Products and Next Level Experience in the Full Carvonix App. Let the adventure begin!</Typography>
                    <div className='mt-4 flex mx-auto justify-center items-center lg:justify-start gap-4'>
                        <Image src={Appstore} alt="Get on App Store" />
                        <Image src={Playstore} alt="Get on  play store" />
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HeroSection