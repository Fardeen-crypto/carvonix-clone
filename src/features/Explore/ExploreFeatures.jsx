import React from 'react'
import MainLayout from '../../layout/CommonLayout'
import MainExplore from './components/MainExplore'

const ExploreFeatures = () => {
    return (
        <div className=" min-h-screen w-full bg-[#121313]">
            <MainLayout>
                <MainExplore />
            </MainLayout>
        </div>
    )
}

export default ExploreFeatures
