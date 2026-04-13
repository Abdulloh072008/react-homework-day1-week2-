import React from 'react'
import Frame from "../assets/images/Frame 9.png"
import Component from "../assets/images/Component 2.png"
import vector from "../assets/images/Vector.png"
import button1 from "../assets/images/Button catalog.png"
import frame from "../assets/images/Frame 1851.png"
import logo from "../assets/images/Лого.png"
import iconmaker from "../assets/images/Icon marker white.png"
import Корзина from "../assets/images/Корзина.png"
import Graybutton from '../Shared/Graybutton'
import Button from '../Shared/Button'

const Header = () => {
    return (
        <>
            <header>
                <nav className='bg-[#290C4F] text-white'>
                    <div className='max-w-284 m-auto w-[90%] lg:flex items-center justify-between hidden py-2'>
                        <div className='flex items-center gap-10'>
                            <p className='hover:text-[#E026EE] hover:cursor-pointer'>Доставка</p>
                            <p className='hover:text-[#E026EE] hover:cursor-pointer'>Контакты</p>
                            <p className='hover:text-[#E026EE] hover:cursor-pointer'>О нас</p>
                        </div>
                        <div className='flex items-center gap-8'>
                            <div className='flex items-center gap-1'>
                                <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4">
                                    <path fill-rule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clip-rule="evenodd" />
                                </svg>
                                </span>
                                <p>+7 (495) 320-93-80</p>
                            </div>
                            <img src={Frame} alt="" />
                        </div>
                    </div>
                </nav>

                <nav className='bg-[#8436E8]'>
                    <div className='w-[90%] m-auto lg:hidden flex items-center justify-between py-2'>
                        <img src={Component} alt="" />
                        <img src={vector} alt="" />
                        <img className='hidden' src={button1} alt="" />
                        <div className='flex items-center gap-8 text-white'>
                            <div className='flex items-center gap-1'>
                                <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-7">
                                    <path fill-rule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clip-rule="evenodd" />
                                </svg>
                                </span>
                                <p className='hidden'>+7 (495) 320-93-80</p>
                            </div>
                        </div>
                        <img src={frame} alt="" />
                    </div>

                    <div className='text-white max-w-284 m-auto lg:flex items-center justify-between hidden py-5'>
                        <img src={logo} alt="" />
                        <div className='flex items-center gap-3'>
                            <img src={iconmaker} alt="" />
                            <p>Доставка по всей России</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <img src={iconmaker} alt="" />
                            <p>Самовывоз по Москве</p>
                        </div>
                        <img src={Корзина} alt="" />
                    </div>
                </nav>

                <nav className='max-w-284 lg:flex items-center justify-between hidden py-8 m-auto'>
                    <Graybutton text="Слаймы оптом" />
                    <Graybutton text="Наполнители для слаймов" />
                    <Graybutton text="Аквамозаика" />
                    <Graybutton text="Наборы для опытов" />
                    <Graybutton text="Наборы с эпоксидной смолой" />
                    <Button text="В розницу" />
                </nav>
            </header>
        </>
    )
}

export default Header
