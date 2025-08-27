import React from 'react';
import './Header.css'
import logo from '../../assets/images/logo.png'
import fb from '../../assets/images/fb.svg'
import yt from '../../assets/images/youtube.svg'
import ig from '../../assets/images/insta.svg'
import wa from '../../assets/images/whatsapp.svg'
import moon from '../../assets/images/moon.svg'

const Header = () => {
    return (
        <div className='bg'>
            <div className='container'>
                <div className='navigation_block'>
                    <img src={logo} alt="logo" />
                    <nav>
                        <ul className='menu'>
                            <li><a href="#" className="menu_items">О нас</a></li>
                            <li><a href="#" className="menu_items">Объекты</a></li>
                            <li><a href="#" className="menu_items">Новости</a></li>
                            <li><a href="#" className="menu_items">Забота о клиентах</a></li>
                            <li><a href="#" className="menu_items">Оплата</a></li>
                            <li><a href="#" className="menu_items">Контакты</a></li>
                        </ul>
                    </nav>

                    <div className='additional'>
                        <select id="select">
                            <option value="RU">RU</option>
                            <option value="EN">EN</option>
                        </select>


                        <img src={fb} alt="fb" />
                        <img src={yt} alt="yt" />
                        <img src={ig} alt="ig" />
                        <img src={wa} alt="wa" />
                        <a href="0555 555 555">0555 555 555</a>
                        <img src={moon} alt="moon" />
                    </div>
                </div>


                <button className='leavereq'>
                    <span className="burger_icon"></span>
                    Оставить заявку
                </button>


            </div>
        </div>

    );
};

export default Header;