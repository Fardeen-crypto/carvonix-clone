import React from 'react'
import MainLayout from '../../layout/CommonLayout'
import MainCrew from './components/MainCrew'

const CrewFeatures = () => {
    return (
        <div className=" min-h-screen w-full bg-[#121313]">
            <MainLayout>
                <MainCrew />
            </MainLayout>
        </div>
    )
}

export default CrewFeatures
