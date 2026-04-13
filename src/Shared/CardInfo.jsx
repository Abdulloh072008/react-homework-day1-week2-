import React from 'react'
import frame1709 from "../assets/images/Frame 1709.png"

const CardInfo = (props) => {
    let {name, about, img, img1, img2, img3, img4, mt } = props
    return (
        <div style={{marginTop:mt}} className='shadow-2xl w-fit p-5 rounded-[5px] flex flex-col gap-5'>
            <div className='flex items-center gap-2'>
                <div>
                    <img src={img} alt="" />
                </div>
                <div>
                    <p className='font-bold'>{name}</p>
                     <img className='mt-2' src={frame1709} alt="" />
                </div>
            </div>
            <p className='w-75 text-[15px]'>{about}</p>
            <div className='flex items-center gap-4'>
                <img src={img1} alt="" />
                <img src={img2} alt="" />
                <img src={img3} alt="" />
                <img src={img4} alt="" />
            </div>
            <p>31 мая, 18:22</p>
        </div>
    )
}

export default CardInfo
