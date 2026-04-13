import React from 'react'

const Button = (props) => {
    let {text , w} = props
  return (
    <div>
      <button style={{width:w}} className={ "bg-linear-to-r from-[#F418A5] to-[#BE1CC0] py-2.5 px-4.5 rounded-3xl text-white"}>{text}</button>
    </div>
  )
}

export default Button
