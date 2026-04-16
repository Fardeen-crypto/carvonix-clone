import React from 'react'
import Gif from '../../../assets/images/loading-gif.gif'

const FeaturedGallery = ({ images, setModal, isLoading }) => {

    return (
        <div>

            <div className='w-[95%] mx-auto'>
                <h1 className='text-[rgb(142_142_147)] text-lg lg:text-xl'>
                    Featured Gallery
                </h1>

                {isLoading ? <div className='w-full h-80 flex items-center justify-center'><img className='h-15 w-15' src={Gif} /></div> : images &&
                    <div className='grid gap-2 grid-cols-2'>
                        <div>
                            <img src={images[0]?.path} alt="" className='rounded-xl w-full h-50 md:h-85 object-cover object-center' />
                        </div>
                        {images?.length > 1 && <div className='flex gap-2 flex-col'>
                            <img src={images[1]?.path} alt="" className={`rounded-xl w-full  h-24 object-cover object-center ${images?.length > 2 ? 'md:h-41 ' : 'md:h-85'}`} />
                            {images?.length > 2 && <div className="relative ">
                                <img src={images[2]?.path} alt="" className=' rounded-xl w-full h-23 md:h-41 object-cover object-center' />
                                <div onClick={() => setModal(true)} class="rounded-lg cursor-pointer absolute inset-0 bg-[rgb(56_122_255)] opacity-100 text-white text-center flex items-center justify-center">
                                    {`View all (${images?.length})`}
                                </div>
                            </div>}
                        </div>}
                    </div>
                }
            </div>
        </div>
    )
}

export default FeaturedGallery


//<img src={item?.path} alt="" className='rounded-xl w-full h-50 md:h-85 object-cover object-center' />

{/* <div className="relative " key={index}>
                                    <img src={item?.path} alt="" className='rounded-xl w-full h-50 md:h-45 object-cover object-center' />
                                    <div onClick={() => setModal(true)} class="rounded-lg cursor-pointer absolute inset-0 bg-[rgb(56_122_255)] opacity-100 text-white text-center flex items-center justify-center">
                                        View all
                                    </div>
                                </div> */}

//<img src={item?.path} alt="" className={`rounded-xl w-full h-50  object-cover object-center ${images?.length > 2 ? ' md:h-45' : 'md:h-85'}`} />