import React from 'react'


const Cards = (props) => {
    let {text,img} = props
  return (
    <div className='shadow-2xl h-55  md:w-fit rounded-[5px] '>
      <img className='w-full' src={img} alt="" />
      <div className='p-3'>
        <p className='w-65 text-[18px] hover:text-[#E026EE] hover:cursor-pointer'>{text}</p>
      </div>
    </div>
  )
}

export default Cards
