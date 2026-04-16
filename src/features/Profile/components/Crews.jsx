import React, { useEffect, useState } from 'react'
import Def from '../../../assets/images/crewimg.jpg'
import { useLazyGetCrewQuery } from '../../../Redux/Services/ProfilePageApis'

const Crews = ({ pageId, _id }) => {
    const [page, setPage] = useState(1)
    const [fetchUserCrew, { isLoading }] = useLazyGetCrewQuery()
    const [crew, setCrew] = useState()
    const [NextPage, setNextPage] = useState()

    const nextPage = (pageNum) => {
        setPage(pageNum)
    }

    const GetCrewData = async () => {
        const body = {
            userId: _id,
            page: page
        }
        try {
            const response = await fetchUserCrew(body).unwrap()
            setCrew((prev) => page === 1 ? response.data.docs : [...prev, ...response.data.docs])
            setNextPage(response.data)
        } catch (error) {
            console.log('error', error)
        }
    }

    useEffect(() => {
        GetCrewData()
    }, [page, _id])

    return (
        <div id={pageId} className="m-2 p-2 ">
            <h1 className="text-white text-lg">Crews</h1>
            {NextPage?.totalDocs === 0 || isLoading ? <div className='flex flex-col items-center justify-center text-center p-4 h-45 w-full'>
                <i className="text-white text-xl fa-solid fa-ban opacity-70"></i>
                <h1 className='text-white font-extralight opacity-70'>There are no crews</h1>
            </div> : null}

            <div className="md:grid md:grid-cols-3">
                {crew?.map((items, index) => (
                    <div
                        key={index}
                        className="group cursor-pointer hover:shadow-2xl w-full relative p-2 m-2"
                    >
                        <div className=" w-full h-50 relative overflow-hidden rounded-xl ">
                            <img
                                src={items.bannerImage || Def}
                                alt={items.name}
                                className=" w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-115"
                            />

                            <div className="absolute inset-0 flex items-end p-3 ">
                                <h1 className="text-xl text-white drop-shadow-lg break-all">
                                    {items.name}
                                </h1>
                            </div>
                        </div>
                    </div>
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

export default Crews
