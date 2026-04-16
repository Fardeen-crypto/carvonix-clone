import React, { useState } from 'react'
import SideBar from '../../../components/common/SideBar'
import BgImage from './BgImage'
import VehicleCard from './VehicleCard'
import FeaturedGallery from './FeaturedGallery'
import Specs from './Specs'
import Overview from './Overview'
import Posts from './Posts'
import Mods from './Mods'
import StickyProfile from './StickyProfile'
import { useGetBuildQuery } from '../../../Redux/Services/VehiclePageApis'
import Modal from './Modal'
import { useParams } from 'react-router-dom'
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import '../../../App.css'

const MainExplore = () => {
    const { _id } = useParams()
    const { data: build, isLoading } = useGetBuildQuery(_id)
    const buildData = build?.data?.build;
    const [modal, setModal] = useState(false)

    return (
        <div>
            {modal && <Modal images={buildData?.media} setModal={setModal} />}

            <div className='max-w-7xl flex md:gap-1 mx-auto md:mt-10'>
                <div>
                    <SideBar />
                </div>

                <div className='flex mt-20 md:mt-14 xl:mt-8 w-full flex-col relative'>
                    {isLoading ? <Box
                        sx={{
                            bgcolor: 'white',
                            width: '100vw',
                            height: '100vh',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Skeleton
                            sx={{ bgcolor: 'grey.900' }}
                            variant="rectangular"
                            width='100vw'
                            height='100vh'
                        />
                    </Box>
                        : <div className='relative'>

                            <BgImage _id={_id} BG={buildData?.bannerImage} posts={buildData?.postCount} />

                            <div className='lg:flex'>

                                <div className='w-full'>
                                    <VehicleCard hasFollowedBuild={buildData?.hasFollowedBuild} _id={_id} name={buildData?.name} model={buildData?.model}
                                        make={buildData?.make} year={buildData?.year?.value}
                                    />

                                    <div className='p-2 md:px-8 '>

                                        <FeaturedGallery isLoading={isLoading} images={buildData?.media} setModal={setModal} />

                                        <Specs hp={buildData?.engine?.horsepower} />

                                        <Overview torque={buildData?.engine?.torque} style={buildData?.overview?.body_style}
                                            doors={buildData?.overview?.doors}
                                            transmission={buildData?.drive_train?.transmission}
                                            driveType={buildData?.drive_train?.drive_type}
                                            exteriorColor={buildData?.overview?.exterior_color}
                                            length={buildData?.weight_and_demensions?.overall_length}
                                            height={buildData?.weight_and_demensions?.overall_height}
                                            weight={buildData?.weight_and_demensions?.weight}
                                        />

                                        <Posts _id={_id} />

                                        <Mods _id={_id} />

                                    </div>

                                </div>
                                <StickyProfile fCount={buildData?.user?.followerCount}
                                    isFollowed={buildData?.user?.isFollowed}
                                    pCount={buildData?.user?.postCount}
                                    bCount={buildData?.user?.buildsCount}
                                    fName={buildData?.user?.firstName}
                                    lName={buildData?.user?.lastName}
                                    pImage={buildData?.user?.profileImage}
                                />
                            </div>
                        </div>}


                </div>
            </div>
        </div>
    )
}

export default MainExplore
