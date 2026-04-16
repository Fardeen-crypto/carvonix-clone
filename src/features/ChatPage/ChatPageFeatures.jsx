import React from 'react'
import MainLayout from '../../layout/CommonLayout'
import MainChatPage from './components/MainChatPage'

const ChatPageFeatures = () => {
    return (
        <div className=" min-h-screen w-full bg-[#121313]">
            <MainLayout>
                <MainChatPage />
            </MainLayout>
        </div>
    )
}

export default ChatPageFeatures
