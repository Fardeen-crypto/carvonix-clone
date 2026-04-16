import React, { useEffect, useState } from 'react'
import Typography from '../../../components/typography/Typography';
import { useLazyGetGearsEssentialsQuery } from '../../../Redux/Services/MainPageApis';

const Essentials = () => {

    const [gearsEssentials] = useLazyGetGearsEssentialsQuery()
    const [data, setData] = useState([])
    const getPostData = async () => {
        try {
            const response = await gearsEssentials().unwrap()
            console.log('response', response)
            setData(response.data);
        } catch (err) {
            console.error('Error fetching posts:', err);

        }
    };

    useEffect(() => {
        getPostData();
    }, []);

    return (
        <div className='w-full text-white bg-[#121313] py-6'>
            <div className='max-w-5xl mx-auto p-4'>
                <Typography variant="h1" className='text-xl lg:text-2xl'  >
                    Curated upgrades, gear, and essentials—all in one place.
                </Typography>

                <div id='cards' className='mt-4  gap-2 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5'>

                    {
                        data?.map((item) => {
                            return (
                                <div key={item.id} className='relative cursor-pointer p-2 w-full h-30 transition duration-300 ease-in-out hover:-translate-y-1'>
                                    <div class="absolute inset-0 w-full bg-cover bg-center  rounded-xl opacity-60" style={{ backgroundImage: `url(${item.imageUrl})` }}></div>
                                    <div class="relative p-2 z-10 flex flex-col items-start justify-center h-full">
                                        <h1 className='absolute bottom-0 left-0 font-bold'>{item.name}</h1>
                                    </div>
                                </div>
                            );
                        })
                    }

                </div>
            </div>
        </div>

    )
}

export default Essentials
