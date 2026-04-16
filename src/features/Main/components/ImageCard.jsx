import React from 'react'
import Image from '../../../components/ui/Image'
import { Appstore, FooterCard, Logo, Playstore } from '../../../defaultImages'

const ImageCard = () => {
    return (
        <div class="relative h-110 w-full">
            <div class="absolute inset-0 w-full bg-cover  bg-center " style={{ backgroundImage: `url(${FooterCard})` }}></div>
            <div class="relative z-10 flex flex-col items-center justify-center h-full">
                <Image src={Logo} className='h-17 p-2' />
                <div className='mt-1.5 flex  items-center gap-4'>
                    <Image src={Appstore} alt="Get on App Store" className="cursor-pointer" />
                    <Image src={Playstore} alt="Get on  play store" className="cursor-pointer" />
                </div>
            </div>
        </div>
    )
}

export default ImageCard
