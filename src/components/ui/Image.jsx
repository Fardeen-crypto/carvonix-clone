import React from 'react'

const Image = (props) => {
    return (
        <img src={props.src} alt="" className={props.className} />
    )
}

export default Image
