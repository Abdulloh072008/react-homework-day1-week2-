import React from 'react'
import frame from "../assets/images/Frame.png"
import Button from './Button'

const Carditems = (props) => {
    let { text, img, price, dicprice, icon } = props
    return (
        <div className='relative w-fit'>
            <button className='bg-[orange] p-1 px-3 rounded-3xl absolute -top-4 left-3 flex items-center gap-1'><img src={frame} alt="" />15%</button>
            <img src={img} alt="" />
            <div className='p-2 flex flex-col gap-3'>
                <p className='w-60.75'>{text}</p>
                <div className='flex lg:justify-start justify-between items-center gap-3'>
                    <div className='flex items-center gap-3'>
                        <h1 className='text-[17px] font-bold'>{price}</h1>
                        <p className='text-[gray] text-[14px] line-through'>{dicprice}</p>
                    </div>
                    <img src={icon} alt="" />
                </div>
            </div>
            <div className='mt-3  lg:hidden'>
            <Button text="В корзину" w="100%" />
            </div>
        </div>
    )
}

export default Carditems
