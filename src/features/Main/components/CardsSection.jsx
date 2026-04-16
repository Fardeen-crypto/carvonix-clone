import React from 'react'
import { Engine, LoginPost, Rewards } from '../../../defaultImages'
import Button from '../../../components/ui/Button'
import Image from '../../../components/ui/Image'
import Typography from '../../../components/typography/Typography'

const CardsSection = () => {
    return (
        <div className='w-full text-white bg-[#18191a] py-6'>
            <div className='max-w-5xl mx-auto md:grid md:grid-cols-2'>
                <div id='card-1' className='cursor-pointer hover:shadow-2xl relative p-4 h-80 m-4 transition duration-300 ease-in-out hover:-translate-y-1'>
                    <div class="absolute inset-0 w-full bg-cover bg-center  rounded-xl opacity-30" style={{ backgroundImage: `url(${Engine})` }}></div>
                    <div class="relative p-2 z-10 flex flex-col items-start justify-center h-full">
                        <Typography variant='h1' className='text-lg md:text-xl lg:text-2xl'>Real cars. Real mods. Zero gatekeeping.</Typography>
                        <Typography variant='p' className='text-base mt-2 w-70'>See what others are building and explore full mod lists, progress shots, and finished rides from real members.</Typography>
                        <Button className='hover:underline mt-2 flex items-center gap-1 text-blue-500 cursor-pointer font-bold' >Explore Builds <i className="fa-solid fa-arrow-right"></i></Button>
                    </div>
                </div>
                <div id='card-2' className='cursor-pointer hover:shadow-2xl relative h-80 m-4 p-4 flex transition duration-300 ease-in-out hover:-translate-y-1'>
                    <div class="absolute inset-0 w-full bg-cover bg-center rounded-xl" style={{ backgroundImage: `url(${LoginPost})` }}></div>
                    <div class="relative p-2 z-10 flex flex-col items-start justify-center h-full">
                        <div>
                            <Typography variant='h1' className='text-lg md:text-xl lg:text-2xl'>Earn Rewards</Typography>
                            <Typography variant='p' className='text-base mt-2 w-70 md:w-40 lg:w-70'>Every post comment and connection earns you points towards paths or entries into exclusive giveaways.</Typography>
                            <Button className='hover:underline mt-2 flex items-center gap-1 text-blue-500 cursor-pointer font-bold'>Learn more<i className="fa-solid fa-arrow-right"></i></Button></div>
                    </div>
                    <div className='hidden md:flex'>
                        <Image src={Rewards} className='opacity-85 h-50 absolute bottom-0 right-5' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CardsSection
