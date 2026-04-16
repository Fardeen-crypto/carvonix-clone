import React from 'react'
import {
    Mod1, Mod2, Mod3, Mod4, Mod5, Mod6, Mod7, Mod8, Mod9
} from '../../../defaultImages'


const Overview = ({ torque, style, doors, transmission, driveType, exteriorColor, length, height, weight }) => {
    return (
        <div>
            {/*OverView Component*/}
            <div className='w-[95%] mx-auto mt-4'>
                <div className='flex justify-between items-center'>
                    <h1 className='text-[rgb(142_142_147)] text-base lg:text-lg'>Overview</h1>
                    <button className='flex cursor-pointer items-center gap-2 text-blue-500 text-xs'>View all mods
                        <svg width="5" height="11" viewBox="0 0 5 11" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#387AFF"><path d="M0.183058 10.2908C-0.0610194 10.0118 -0.0610194 9.55958 0.183058 9.28064L3.49112 5.5L0.183059 1.71936C-0.061019 1.44042 -0.061019 0.988155 0.183059 0.709209C0.427136 0.430264 0.822865 0.430264 1.06694 0.709209L4.81694 4.99492C5.06102 5.27387 5.06102 5.72613 4.81694 6.00508L1.06694 10.2908C0.822864 10.5697 0.427136 10.5697 0.183058 10.2908Z" fill="#387AFF"></path></svg>
                    </button>
                </div>
                <div className='lg:grid lg:grid-cols-2 lg:gap-2'>
                    <div className='bg-[rgb(24_25_26)] flex items-center gap-2 px-2 py-3'>
                        <img src={Mod1} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Torque</p>
                            <h1 className='text-xs'>{torque || "---"} lb-ft</h1>
                        </div>
                    </div>
                    <div className='md:bg-[rgb(24_25_26)] flex items-center gap-2 px-2 py-3'>
                        <img src={Mod6} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Transmission</p>
                            <h1 className='text-xs'>{transmission || "---"}</h1>
                        </div>
                    </div>
                    <div className='bg-[rgb(24_25_26)] md:bg-transparent flex items-center gap-2 px-2 py-3'>
                        <img src={Mod2} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Drive Type</p>
                            <h1 className='text-xs'>{driveType || "---"}</h1>
                        </div>
                    </div>
                    <div className='flex items-center gap-2 px-2 py-3'>
                        <img src={Mod7} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Body Style</p>
                            <h1 className='text-xs'>{style || "---"}</h1>
                        </div>
                    </div>
                    <div className='bg-[rgb(24_25_26)] flex items-center gap-2 px-2 py-3'>
                        <img src={Mod3} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Weight</p>
                            <h1 className='text-xs'>{weight || "---"}</h1>
                        </div>
                    </div>
                    <div className='md:bg-[rgb(24_25_26)]  flex items-center gap-2 px-2 py-3'>
                        <img src={Mod8} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Overall Height</p>
                            <h1 className='text-xs'>{height || "---"}</h1>
                        </div>
                    </div>
                    <div className='bg-[rgb(24_25_26)] md:bg-transparent flex items-center gap-2 px-2 py-3'>
                        <img src={Mod4} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Overall Length</p>
                            <h1 className='text-xs'>{length || "---"}</h1>
                        </div>
                    </div>
                    <div className='  flex items-center gap-2 px-2 py-3'>
                        <img src={Mod9} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Exterior Color</p>
                            <h1 className='text-xs'>{exteriorColor || "---"}</h1>
                        </div>
                    </div>
                    <div className='bg-[rgb(24_25_26)]  flex items-center gap-2 px-2 py-3'>
                        <img src={Mod5} alt="" />
                        <div className='text-white '>
                            <p className='text-[10px] text-[rgb(142_142_147)]'>Doors</p>
                            <h1 className='text-xs'>{doors || "---"}</h1>
                        </div>
                    </div>
                </div>
            </div>
            {/*OverView Component End*/}
        </div>
    )
}

export default Overview
