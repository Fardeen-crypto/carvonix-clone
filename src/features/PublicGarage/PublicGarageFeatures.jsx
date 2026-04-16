import React from 'react'
import MainGarage from './components/MainGarage'
import MainLayout from '../../layout/CommonLayout'

const PublicGarageFeatures = () => {
    return (
        <div className=" min-h-screen w-full bg-[#121313]">
            <MainLayout>
                <MainGarage />
            </MainLayout>
        </div>
    )
}

export default PublicGarageFeatures
