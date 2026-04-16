import React from 'react'
import MainLayout from '../../layout/CommonLayout'
import MainMessenger from './components/MainMessenger'

const MessengerFeatures = () => {
    return (
        <div className=" min-h-screen w-full bg-[#121313]">
            <MainLayout>
                <MainMessenger />
            </MainLayout>
        </div>
    )
}

export default MessengerFeatures
