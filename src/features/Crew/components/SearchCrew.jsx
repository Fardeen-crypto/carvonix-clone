import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useLazySearchCrewQuery } from '../../../Redux/Services/CrewPageApis'
import Gif from "../../../assets/images/loading-gif.gif"
import { debounce } from 'lodash'

const SearchCrew = () => {
    const [input, setInput] = useState("")
    const [crew, setCrew] = useState([])
    const [fetchCrew, { isLoading }] = useLazySearchCrewQuery()

    const getCrew = async (value) => {
        try {
            const response = await fetchCrew({ searchBy: value }).unwrap()
            setCrew(response?.data)
        } catch (error) {
            console.log('error', error)
        }
    }

    // ✅ create debounce ONCE
    const debouncedGetCrew = useMemo(
        () => debounce(getCrew, 500),
        []
    )

    const handleChange = useCallback((e) => {
        const value = e.target.value
        setInput(value)

        if (value.trim() === '') {
            debouncedGetCrew.cancel()
            setCrew([])
        } else {
            debouncedGetCrew(value)
        }
    }, [])

    const clearInput = () => {
        debouncedGetCrew.cancel()
        setInput('')
        setCrew([])
    }

    // ✅ cleanup debounce
    useEffect(() => {
        return () => debouncedGetCrew.cancel()
    }, [])

    return (
        <div className='px-3 mt-6 w-full flex flex-col items-center justify-center'>
            <div className='rounded w-full flex items-center justify-between px-4 py-2.25 border border-[#8e8e93] bg-[#1e1e1f]'>
                <input
                    value={input}
                    onChange={handleChange}
                    type="text"
                    placeholder='Search Carvonix Crews'
                    className='outline-none w-full text-sm'
                />
                {input && (
                    <i
                        onClick={clearInput}
                        className="text-blue-500 fa-solid fa-xmark cursor-pointer"
                    ></i>
                )}
            </div>

            <div className='bg-[#212225] flex flex-col gap-4 w-full no-scrollbar overflow-y-auto'>
                {isLoading ? (
                    <div className='flex items-center justify-center w-full h-full'>
                        <img src={Gif} className='h-8 w-8' />
                    </div>
                ) : (
                    crew?.docs?.map((item, index) => (
                        <div key={index} className='p-2 flex items-center justify-between'>
                            <div className='flex items-center gap-4'>
                                <img src={item?.profileImage} className='h-11 w-11 rounded-full object-cover' />
                                <h1 className='text-xs text-blue-500'>{item?.name}</h1>
                            </div>
                        </div>
                    ))
                )}

                {crew?.totalDocs === 0 && (
                    <div className='flex flex-col items-center justify-center text-center p-4'>
                        <i className="text-white text-4xl fa-solid fa-ban opacity-70"></i>
                        <h1 className='text-white font-extralight opacity-70'>No Result Found</h1>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SearchCrew
