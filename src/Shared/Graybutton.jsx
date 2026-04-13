import React from 'react'
import group from "../assets/images/Group.png"

const Graybutton = (props) => {
    let { text } = props
    return (
        <div>
            <button className='bg-[#F9F9F9] py-3 px-5 rounded-[30px] flex items-center gap-2'>{text} <img className='mt-1' src={group} alt="" /></button>
        </div>
    )
}

export default Graybutton
