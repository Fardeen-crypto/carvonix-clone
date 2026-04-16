import React from 'react'

const Video = (props) => {
    return (
        <video
            autoPlay
            loop
            muted
            controls={false}
            type="video/mp4"
            className={props.className}
            src={props.src}>
        </video>
    )
}

export default Video
