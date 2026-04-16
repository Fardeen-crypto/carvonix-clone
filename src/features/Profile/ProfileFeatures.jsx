import React, { useState } from 'react'
import MainLayout from '../../layout/CommonLayout'
import MainContent from './components/MainContent'

const ProfileFeatures = () => {

    return (
        <div className=" min-h-screen w-full bg-[#121313]">
            <MainLayout>
                <MainContent />
            </MainLayout>
        </div>
    )
}

export default ProfileFeatures
