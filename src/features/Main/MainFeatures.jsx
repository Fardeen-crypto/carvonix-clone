import React from 'react'
import {
    HeroSection, GearEssentials, CarPoster, CarCulture, CardsSection,
    Communities, MobileSection, FeaturedProducts, ImageCard
} from './components/defaultComponents'
import MainLayout from '../../layout/CommonLayout'

const MainFeatures = () => {

    return (

        <MainLayout>
            <HeroSection />

            <FeaturedProducts />

            <GearEssentials />

            <CarPoster />

            <MobileSection />

            <Communities />

            <CarCulture />

            <CardsSection />

            <ImageCard />
        </MainLayout>

    )
}

export default MainFeatures
