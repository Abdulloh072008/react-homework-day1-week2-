import React from 'react'

const Card = (props) => {
    let {text,img} = props 
  return (
    <div className='bg-[#5A2CA4] rounded-2xl w-fit py-3 px-7 flex flex-col items-center'>
      <img className='lg:w-60 md:w-68 w-26' src={img} alt="" />
      <p className='text-[14px]'>{text}</p>
    </div>
  )
}

export default Card
