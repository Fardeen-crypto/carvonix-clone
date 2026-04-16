import React from 'react'
import { Mobile } from '../../../defaultImages'
import Image from '../../../components/ui/Image'
import Typography from '../../../components/typography/Typography'

const MobileSection = () => {
    return (
        <div className='w-full bg-[#19191d] text-white p-4'>
            <div className='max-w-5xl mx-auto lg:flex lg:flex-row-reverse'>
                <div className=' lg:w-1/2 lg:flex flex-col justify-center items-start'>
                    <Typography variant='h1' className='text-xl lg:text-3xl' >The App</Typography>
                    <Typography className='md:text-center lg:text-start mt-2 lg:mt-6 opacity-70 lg:opacity-100 lg:w-120'>Our committed team has been diligently advancing the development of CARVONIX™. Our primary emphasis has been on honing these pivotal features of the app, offering users a comprehensive and immersive platform to connect, share, and revel in their automotive passion.</Typography>
                </div>
                <div className='flex items-center justify-center lg:w-1/2'>
                    <Image src={Mobile} />
                </div>
            </div>
        </div>

    )
}

export default MobileSection
