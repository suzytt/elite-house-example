import React from 'react';
import './Footer.css';
import pic1 from '../../assets/images/1 (2).png';
import pic2 from '../../assets/images/2 (2).png';
import pic3 from '../../assets/images/3 (2).png';
import logo from '../../assets/images/logo white.png';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer_inner">

                    <div className="footer_column">

                        <ul className="footer_nav">
                            <li><a href="" className="footer_items">О нас</a></li>
                            <li><a href="" className="footer_items">Объекты</a></li>
                            <li><a href="" className="footer_items">Онлайн-камеры</a></li>
                            <li><a href="" className="footer_items">Новости</a></li>
                            <li><a href="" className="footer_items">Медиа</a></li>
                            <li><a href="" className="footer_items">Вакансии</a></li>
                            <li><a href="" className="footer_items">Забота о клиентах</a></li>
                        </ul>
                    </div>

                    <div className="footer_column">

                        <ul className="footer_nav">
                            <li><a href="" className="footer_items">Управляющая компания</a></li>
                            <li><a href="" className="footer_items">Агентская программа</a></li>
                            <li><a href="" className="footer_items">Способы оплаты</a></li>
                            <li><a href="" className="footer_items">Barter.kg</a></li>
                            <li><a href="" className="footer_items">Контакты</a></li>
                            <li><a href="" className="footer_items">Офисы продаж</a></li>
                        </ul>
                    </div>

                    <div className="footer_column">
                        <p>Адрес</p>
                        <p>г.Бишкек, ул. Абдрахманова, 170/1,<br />бизнес-центр «Ордо», 7 этаж</p>
                        <div className="footer_socials">
                            <img src={pic1} alt="fb" />
                            <img src={pic2} alt="inst" />
                            <img src={pic3} alt="yt" />
                        </div>
                    </div>

                    <div className="footer_column ">
                        <p>Телефон:</p>
                        <p>0 (555) 555-555 <br /> 0 (312) 463-434</p>
                        <p>E-mail: elithouse@gmail.com</p>
                    </div>

                    <div className="footer_logo">
                        <img src={logo} alt="logo" />
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
