import React, { useEffect, useState } from 'react'
import Default from '../../../assets/images/defaultImage.png'
import { useLazyGetVehiclesQuery } from '../../../Redux/Services/ProfilePageApis'
import { Link } from 'react-router-dom'

const Vehicles = ({ pageId, _id }) => {
    const [page, setPage] = useState(1)
    const [fetchUserBuild, { isLoading }] = useLazyGetVehiclesQuery()
    const [vehicle, setVehicle] = useState()
    const [NextPage, setNextPage] = useState()
    const nextPage = (pageNum) => {
        setPage(pageNum)
    }
    //year,make,model
    const VehicleData = async () => {
        const body = {
            userId: _id,
            page: page
        }
        try {
            const response = await fetchUserBuild(body).unwrap()
            console.log('vehucle', response.data.docs)
            setVehicle((prev) => page === 1 ? response.data.docs : [...prev, ...response.data.docs])
            setNextPage(response.data)
        } catch (error) {
            console.log('error', error)
        }
    }
    useEffect(() => {
        VehicleData()
    }, [page, _id])

    return (
        <div id={pageId} className="m-2 p-2 lg:mt-33">
            <div className="flex gap-2 items-center">
                <h1 className="text-white text-lg">Vehicles</h1>
                <p className="text-white bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center">
                    {NextPage?.totalDocs}
                </p>
            </div>

            {NextPage?.totalDocs === 0 || isLoading ? <div className='flex flex-col items-center justify-center text-center p-4 h-45 w-full'>
                <i className="text-white text-xl fa-solid fa-ban opacity-70"></i>
                <h1 className='text-white font-extralight opacity-70'>There are no vehicles</h1>
            </div> : null}

            <div className="md:grid md:grid-cols-2">
                {vehicle?.map((vehicle, index) => (
                    <Link key={index} to={`/user/garage/${vehicle?.year?.value}/${vehicle?.make}/${vehicle?.model}/${vehicle?._id}`} >
                        <div
                            className="group cursor-pointer hover:shadow-2xl relative p-2 h-80 m-4"
                        >
                            <div className="absolute inset-0 overflow-hidden rounded-xl">
                                <img
                                    src={vehicle.bannerImage || Default}
                                    alt={vehicle.name}
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 "
                                />
                            </div>

                            <div className="relative p-2 h-full">
                                <div className="w-full flex justify-end">
                                    <div className="flex items-center gap-2 bg-neutral-800 w-fit p-1 rounded-full">
                                        <div className="bg-blue-500 rounded-full w-5 h-5 flex items-center justify-center"></div>
                                        <h1 className="text-white text-sm">Current</h1>
                                    </div>
                                </div>

                                <div className="text-white gap-1 h-[93%] flex flex-col justify-end text-xs">
                                    <h1>
                                        {vehicle?.year?.value} {vehicle?.model}
                                    </h1>
                                    <h1 className="md:text-xl">{vehicle?.name}</h1>
                                </div>
                            </div>
                        </div>
                    </Link>

                ))}

                {NextPage?.hasNextPage && (
                    <div className="mt-4 text-sm text-blue-500">
                        <button
                            onClick={() => nextPage(page + 1)}
                            className="cursor-pointer active:scale-90 hover:text-blue-400"
                        >
                            See more ↓
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Vehicles
