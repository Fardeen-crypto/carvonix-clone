import React from 'react'
import { Legendry } from '../../../defaultImages'
import Image from '../../../components/ui/Image'

const CarPoster = () => {
    return (
        <div className='w-full bg-[#121313] '>
            <div className='max-w-5xl mx-auto py-6 px-4 flex items-center justify-center'>
                <Image src={Legendry} />
            </div>
        </div>
    )
}

export default CarPoster
