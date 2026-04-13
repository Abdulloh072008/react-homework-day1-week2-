import React from 'react'
import group24 from "../assets/images/Group 24.png"
import Button from '../Shared/Button'
import Slider1 from '../assets/images/Slider1.png'
import Slider2 from '../assets/images/Slide2.png'
import рука from '../assets/images/рука 1.png'
import БАННЕР from '../assets/images/БАННЕР ДОСТАВКА+А 1.png'
import Cards from '../Shared/Cards'
import rectangle from "../assets/images/Rectangle 40.png"
import rectangle2 from "../assets/images/Rectangle 42.png"
import rectangle3 from "../assets/images/Rectangle 43.png"
import Card from '../Shared/Card'
import logo2 from '../assets/images/лого БОМБА СЛАЙМ.png'
import logo3 from '../assets/images/Logo supplements.png'
import logo4 from '../assets/images/Logo4 supplements.png'
import logo5 from '../assets/images/ЛОГО СМОЛА+ 1.png'
import rectangle8 from '../assets/images/Rectangle 8.png'
import rectangle10 from '../assets/images/Rectangle 10.png'
import rectangle11 from '../assets/images/Rectangle 11.png'
import rectangle12 from '../assets/images/Rectangle 12.png'
import rectangle13 from '../assets/images/Rectangle 13.png'
import rectangle14 from '../assets/images/Rectangle 14.png'
import rectangle15 from '../assets/images/Rectangle 15.png'
import rectangle16 from '../assets/images/Rectangle 16.png'
import rectangle17 from '../assets/images/Rectangle 17.png'
import rectangle18 from '../assets/images/Rectangle 18.png'
import rectangle19 from '../assets/images/Rectangle 19.png'
import rectangle20 from '../assets/images/Rectangle 20.png'
import rectangle21 from '../assets/images/Rectangle 21.png'
import rectangle22 from '../assets/images/Rectangle 22.png'
import rectangle23 from '../assets/images/Rectangle 23.png'
import rectangle24 from '../assets/images/Rectangle 24.png'
import rectangle25 from '../assets/images/Rectangle 25.png'
import rectangle26 from '../assets/images/Rectangle 26.png'
import rectangle27 from '../assets/images/Rectangle 27.png'
import rectangle28 from '../assets/images/Rectangle 28.png'
import Carditems from '../Shared/Carditems'
import iconinfo from '../assets/images/Icon info.png'
import rectangle4 from '../assets/images/Rectangle 4.png'
import one from '../assets/images/1+ 1.png'
import rectangle1 from '../assets/images/Rectangle 3.png'
import icon1 from '../assets/images/Icon.png'
import icon2 from '../assets/images/Icon2.png'
import icon3 from '../assets/images/Icon3.png'
import icon4 from '../assets/images/Icon4.png'
import Видео from '../assets/images/Видео.png'
import Видео2 from '../assets/images/Видео2.png'
import Видео3 from '../assets/images/Видео3.png'
import CardInfo from '../Shared/CardInfo'
import Ellipse from '../assets/images/Ellipse 6.png'
import rectangl1 from '../assets/images/Rectangle 1.png'
import rectangl2 from '../assets/images/Rectangle 2.png'
import rectangl4 from '../assets/images/Rectangle 5.png'
import rectangl6 from '../assets/images/Rectangle 6.png'

const Main = () => {
    return (
        <>
            <main>
                <section className='bg-[black] text-white max-w-7xl m-auto hidden lg:flex items-center justify-between rounded-[10px] relative'>
                    <img className='absolute -left-8.75' src={Slider1} alt="" />
                    <div className='px-10 pl-13'>
                        <h1 className='text-[55px] font-bold'><span className='bg-[#0BB200] py-1 px-4 rounded-[10px]'>Эпоксидная <br /></span>
                            <span className='bg-[black] px-4'>смола для <br /></span> <span className='px-4'>творчества</span></h1>
                        <div className='px-4 mt-5'>
                            <Button ui="px-4" text="Подробнее" />
                        </div>
                    </div>
                    <div>
                        <img className='rounded-[10px]' src={group24} alt="" />
                    </div>
                    <img className='absolute -right-9 z-1' src={Slider2} alt="" />
                    <img className='absolute right-0 top-20' src={рука} alt="" />
                </section>

                <section className='w-[90%] md:py-10 m-auto bg-cover bg-center lg:hidden py-4 rounded-[5px] my-7' style={{ backgroundImage: `url(${БАННЕР})` }}>
                    <h1 className=' px-3 md:px-10 md:text-[32px] text-[20px] font-bold'><span className=' text-white bg-[#8436E8] py-1 px-3 rounded-[5px]'>Бесплатная</span> <br /> <span className='px-3'>доставка</span></h1>
                    <p className='md:w-65 w-40 mt-5 md:text-[15px] text-[13px] md:px-13 px-6'>Акция действует при заказе от 100 000 руб. </p>
                    <div className='hidden md:block px-3 mt-5 md:px-10'>
                        <Button text="Перейти к акции" />
                    </div>
                </section>

                <section className='relative max-w-7xl m-auto w-[90%] pt-10 '>
                    <img className='absolute -left-9 top-25 hidden lg:block' src={Slider1} alt="" />
                    <div className='flex items-center justify-between gap-5 overflow-auto pb-15'>
                        <Cards text="Предложение для оптовиков, СП и дистрибьюторов" img={rectangle} />
                        <Cards text="Предложение для родительских комитетов" img={rectangle2} />
                        <Cards text="Большая семья" img={rectangle3} />
                        <Cards text="Предложение для родительских комитетов" img={rectangle2} />
                    </div>
                    <img className='absolute top-25 -right-9 hidden lg:block' src={Slider2} alt="" />
                </section>

                <section className='bg-[#8436E8]' >
                    <div className='text-white md:text-[32px] text-[22px] max-w-7xl m-auto w-[90%] py-10'>
                        <h1>Наши торговые марки</h1>
                        <div className='mt-10 flex items-center justify-between flex-wrap gap-5'>
                            <Card text="Бомба слайм" img={logo2} />
                            <Card text="Научно нескучно" img={logo3} />
                            <Card text="EASY BEADS" img={logo4} />
                            <Card text="Magical crystal" img={logo5} />
                        </div>
                    </div>
                </section>

                <section className='max-w-7xl m-auto w-[90%] py-6 lg:py-10'>
                    <div className='flex lg:items-center justify-between flex-col lg:flex-row gap-3'>
                        <div className='lg:w-187.5 text-[15px]'>
                            <h1 className='md:text-[32px] text-[22px] font-bold'>Слаймы</h1>
                            <p className='hidden md:block mt-3 lg:mt-5'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
                            <p className='md:hidden mt-3'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся...</p>
                        </div>
                        <div>
                            <p className='text-[#E026EE] underline'>Показать все товары</p>
                        </div>
                    </div>

                    <div className=' flex overflow-auto py-10 items-center justify-between gap-5'>
                        <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle8} price="10 249 ₽/опт " dicprice="1 215 ₽" icon={iconinfo} />
                        <Carditems text="Набор «Слим с блестками и глазками своими руками»..." img={rectangle10} price="6 049 ₽/опт  " icon={iconinfo} />
                        <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle11} price="10 249 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                        <Carditems text="Слаймы набор для опытов сделай сам набор слаймов..." img={rectangle12} price="1 049 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                    </div>
                </section>

                <section className='bg-[#F9F9F9] p-6 lg:py-10'>
                    <div className='max-w-7xl m-auto w-[95%] '>
                        <div className='flex lg:items-center justify-between flex-col lg:flex-row gap-3'>
                            <div className='lg:w-187.5 text-[15px]'>
                                <h1 className='md:text-[32px] text-[22px] font-bold'>Наполнители для слаймов</h1>
                                <p className='hidden md:block mt-3 lg:mt-5'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
                                <p className='md:hidden mt-3'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся...</p>
                            </div>
                            <div>
                                <p className='text-[#E026EE] underline'>Показать все товары</p>
                            </div>
                        </div>

                        <div className=' flex overflow-auto py-10 items-center justify-between gap-5'>
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle13} price="10 249 ₽/опт " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Набор «Слим с блестками и глазками своими руками»..." img={rectangle14} price="6 049 ₽/опт  " icon={iconinfo} />
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle15} price="10 249 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Слаймы набор для опытов сделай сам набор слаймов..." img={rectangle16} price="1 049 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                        </div>
                    </div>
                </section>

                <section className=' p-6 lg:py-10'>
                    <div className='max-w-7xl m-auto w-[95%] '>
                        <div className='flex lg:items-center justify-between flex-col lg:flex-row gap-3'>
                            <div className='lg:w-187.5 text-[15px]'>
                                <h1 className='md:text-[32px] text-[22px] font-bold'>Наполнители для слаймов</h1>
                                <p className='hidden md:block mt-3 lg:mt-5'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
                                <p className='md:hidden mt-3'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся...</p>
                            </div>
                            <div>
                                <p className='text-[#E026EE] underline'>Показать все товары</p>
                            </div>
                        </div>

                        <div className=' flex overflow-auto py-10 items-center justify-between gap-5'>
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle17} price="10 249 ₽/опт " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Набор «Слим с блестками и глазками своими руками»..." img={rectangle18} price="6 049 ₽/опт  " icon={iconinfo} />
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle19} price="10 249 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Слаймы набор для опытов сделай сам набор слаймов..." img={rectangle20} price="1 049 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                        </div>
                    </div>
                </section>

                <section className='w-[90%] hidden lg:block max-w-7xl md:py-10 lg:py-15 m-auto bg-cover bg-center py-5 rounded-[5px] my-7' style={{ backgroundImage: `url(${rectangle4})` }}>
                    <h1 className=' px-3 md:px-10 md:text-[32px] text-[20px] font-bold'><span className=' text-white bg-[#8436E8] py-1 px-3 rounded-[5px]'>Бесплатная доставка</span></h1>
                    <p className='md:w-65 lg:w-full w-40 mt-5 md:text-[15px] text-[13px] md:px-13 px-6'>Акция действует при заказе от 100 000 руб. </p>
                    <div className='hidden md:block px-3 mt-5 md:px-10'>
                        <Button text="Перейти к акции" />
                    </div>
                </section>

                <section className='w-[90%] md:py-10 m-auto bg-cover bg-center lg:hidden py-4 rounded-[5px] my-7' style={{ backgroundImage: `url(${БАННЕР})` }}>
                    <h1 className=' px-3 md:px-10 md:text-[32px] text-[20px] font-bold'><span className=' text-white bg-[#8436E8] py-1 px-3 rounded-[5px]'>Бесплатная</span> <br /> <span className='px-3'>доставка</span></h1>
                    <p className='md:w-65 w-40 mt-5 md:text-[15px] text-[13px] md:px-13 px-6'>Акция действует при заказе от 100 000 руб. </p>
                    <div className='hidden md:block px-3 mt-5 md:px-10'>
                        <Button text="Перейти к акции" />
                    </div>
                </section>

                <section className='bg-[#F9F9F9] p-6 lg:py-10'>
                    <div className='max-w-7xl m-auto w-[95%] '>
                        <div className='flex lg:items-center justify-between flex-col lg:flex-row gap-3'>
                            <div className='lg:w-187.5 text-[15px]'>
                                <h1 className='md:text-[32px] text-[22px] font-bold'>Наборы для опытов</h1>
                                <p className='hidden md:block mt-3 lg:mt-5'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
                                <p className='md:hidden mt-3'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся...</p>
                            </div>
                            <div>
                                <p className='text-[#E026EE] underline'>Показать все товары</p>
                            </div>
                        </div>

                        <div className=' flex overflow-auto py-10 items-center justify-between gap-5'>
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle21} price="10 249 ₽/опт " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Набор «Слим с блестками и глазками своими руками»..." img={rectangle22} price="6 049 ₽/опт  " icon={iconinfo} />
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle23} price="10 249 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Слаймы набор для опытов сделай сам набор слаймов..." img={rectangle24} price="1 049 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                        </div>
                    </div>
                </section>

                <section className='bg-[#F9F9F9] p-6 lg:py-10'>
                    <div className='max-w-7xl m-auto w-[95%] '>
                        <div className='flex lg:items-center justify-between flex-col lg:flex-row gap-3'>
                            <div className='lg:w-187.5 text-[15px]'>
                                <h1 className='md:text-[32px] text-[22px] font-bold'>Наборы для опытов</h1>
                                <p className='hidden md:block mt-3 lg:mt-5'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
                                <p className='md:hidden mt-3'>Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся...</p>
                            </div>
                            <div>
                                <p className='text-[#E026EE] underline'>Показать все товары</p>
                            </div>
                        </div>

                        <div className=' flex overflow-auto py-10 items-center justify-between gap-5'>
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle25} price="10 249 ₽/опт " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Набор «Слим с блестками и глазками своими руками»..." img={rectangle26} price="6 049 ₽/опт  " icon={iconinfo} />
                            <Carditems text="Слайм большой набор для девочек (добавки шармики..." img={rectangle27} price="10 249 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                            <Carditems text="Слаймы набор для опытов сделай сам набор слаймов..." img={rectangle28} price="1 049 ₽/опт  " dicprice="1 215 ₽" icon={iconinfo} />
                        </div>
                    </div>
                </section>

                <section className='bg-cover bg-center py-5 lg:py-0' style={{ backgroundImage: `url(${rectangle1})` }}>
                    <div className='max-w-7xl m-auto w-[90%] flex items-center justify-between'>
                        <div className='lg:w-139 flex flex-col gap-3 md:gap-5 lg:gap-10'>
                            <h1 className='lg:text-[32px] md:text-[28px] text-[20px] font-bold'>Наборы с эпоксидной смолой</h1>
                            <p className='lg:w-90 lg:text-[17px] text-[14px] hidden md:block'>Жмите на кнопку «Уведомить, когда будет»,
                                и мы напишем, когда придет товар. </p>
                            <p className='text-[13px] md:hidden'>Жмите на кнопку «Уведомить»</p>
                            <div className='hidden md:block'>
                                <Button text="Уведомить, когда будет" />
                            </div>
                        </div>
                        <div>
                            <img src={one} alt="" />
                        </div>
                    </div>
                </section>

                <section className='max-w-7xl m-auto w-[90%] py-10'>
                    <h1 className='md:text-[32px] text-[22px] font-bold'>Слаймы оптом с доставкой по России</h1>
                    <div className='flex items-center justify-between flex-wrap gap-3 mt-5'>
                        <div className=' lg:w-65 md:w-78 flex flex-col items-start mt-5'>
                            <div className='md:flex-col gap-5 flex flex-row lg:items-start items-center'>
                                <img src={icon1} alt="" />
                                <h1 className='md:text-[18px] lg:text-[15px] text-[16px] font-bold '>Минимальная сумма
                                    закупки</h1>
                            </div>
                            <div>
                                <p className='text-[#1A1A1A] text-[13px] mt-2'>Не берите лишнего, берите столько, сколько требуется. Даже по одной штуке разных брендов. Мы отгружаем заказ от 10000 рублей</p>
                            </div>
                        </div>
                        <div className=' lg:w-65 md:w-78 flex flex-col items-start mt-5'>
                            <div className='md:flex-col gap-5 flex flex-row lg:items-start items-center'>
                                <img src={icon2} alt="" />
                                <h1 className='md:text-[18px] lg:text-[15px] text-[16px] font-bold '>Широкий территориальный охват</h1>
                            </div>
                            <div>
                                <p className='text-[#1A1A1A] text-[13px] mt-2'>Мы работаем со всей Россией и странами ближнего зарубежья. Доставка осуществляется СДЭКом, готовы обсуждать и ваши способы</p>
                            </div>
                        </div>
                        <div className=' lg:w-65 md:w-78 flex flex-col items-start mt-5'>
                            <div className='md:flex-col gap-5 flex flex-row lg:items-start items-center'>
                                <img src={icon3} alt="" />
                                <h1 className='md:text-[18px] lg:text-[15px] text-[16px] font-bold '>Здоровье детей
                                    на первом месте</h1>
                            </div>
                            <div>
                                <p className='text-[#1A1A1A] text-[13px] mt-2'>В составе наших слаймов отсутствует жесткая химия.
                                    В основе натуральное сырье и пищевые красители. Имеются сертификаты качества</p>
                            </div>
                        </div>
                        <div className=' lg:w-65 md:w-78 flex flex-col items-start mt-5'>
                            <div className='md:flex-col gap-5 flex flex-row lg:items-start items-center'>
                                <img src={icon4} alt="" />
                                <h1 className='md:text-[18px] lg:text-[15px] text-[16px] font-bold '>Продаем развивающие игры
                                    с 2010 года</h1>
                            </div>
                            <div>
                                <p className='text-[#1A1A1A] text-[13px] mt-2'>Мы знаем все особенности работы с детским товаром.
                                    Все оптовые цены в меню указаны без учета скидок.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='max-w-7xl m-auto w-[90%] md:py-10 mb-10'>
                    <div>
                        <img className='w-400 hidden lg:block' src={Видео} alt="" />
                        <img className='lg:hidden md:block hidden w-400' src={Видео2} alt="" />
                        <img className='lg:hidden md:hidden  w-400' src={Видео3} alt="" />
                    </div>
                </section>

                <section className='bg-[#F9F9F9] py-8'>
                    <div className='max-w-284 m-auto w-[90%] '>
                        <h1 className='md:text-[32px] text-[22px]'>Отзывы клиентов из<span className='text-border text-transparent bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text '> Wildberries</span></h1>
                        <div className='mt-7 flex justify-between  gap-8'>
                            <div>
                                <CardInfo img3={rectangl4} img1={rectangl1} img2={rectangl2} about="Берём уже второй раз. Восторгу нет предела! Первый раз дизайны выдумывали сами, в этот раз делали по брошюрке. Детям неимоверно интересно! Моим 4 и 2,8. Качество великолепное! А какое разнообразие! За такую сумму..." name="Андрей" img={Ellipse} />
                                <CardInfo mt="50px" about="Очень крутой набор) ребёнку подарили на день рождения, были в восторге и она и я. Заказали на подарок- получатель тоже в восторге) только в этот раз вместо формочки звездочка-колокольчик. Хотя на листовке с составом набора-..." name="Дарья" img={Ellipse} />
                            </div>
                            <div className='md:block hidden'>
                                <CardInfo about="Берём уже второй раз. Восторгу нет предела! Первый раз дизайны выдумывали сами, в этот раз делали по брошюрке. Детям неимоверно интересно! Моим 4 и 2,8. Качество великолепное! А какое разнообразие! За такую сумму..." name="Виталий" img={Ellipse} />
                                <CardInfo img3={rectangl4} img1={rectangl1} img2={rectangl2} img4={rectangl6} mt="50px" about="Взяли в подарок) Быстро пришел заказ) Упакован очень хорошо в пупырчатую пленку)Ребенок очень рад 😍 " name="Валентин" img={Ellipse} />
                            </div>
                            <div>
                                <CardInfo img3={rectangl4} img1={rectangl1} img2={rectangl2} about="Берём уже второй раз. Восторгу нет предела! Первый раз дизайны выдумывали сами, в этот раз делали по брошюрке. Детям неимоверно интересно! Моим 4 и 2,8. Качество великолепное! А какое разнообразие! За такую сумму..." name="Андрей" img={Ellipse} />
                                <CardInfo mt="50px" img1={rectangl1} about="Набор классный👍🏻 дочь в восторге 😍 пришло в коробке, хорошо упаковано! Спасибо продавцу👍🏻" name="Марина" img={Ellipse} />
                            </div>
                        </div>
                        <div className='flex justify-center mt-5'>
                            <Button text="Показать еще" />
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Main
