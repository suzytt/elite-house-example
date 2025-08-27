import React from 'react';
import './About.css'
import key from '../../../../assets/images/key.png'
import kubok from '../../../../assets/images/kubok.png'
import calendar from '../../../../assets/images/calendar.png'

const About = () => {
    return (
        <section className='about'>
            <div className='container'>
                <div className='about__text'>
                    <h2>О нас</h2>
                    <p>
                        Строительная компания Elite House была основана в 2013 году и является одним из лидеров строительной отрасли Кыргызстана. Компания Elite House не привлекает займы и работает исключительно на собственные средства.
                    </p>
                    <p>
                        По итогам 2019 года компания Elite House была признана «Лучшей компанией по строительству многоэтажных домов премиум-класса в Кыргызстане».
                    </p>
                </div>
                <div className='about__stats'>
                    <div className='stat'>
                        <img src={key} alt="key" />
                        <div>
                            <h3>1000</h3>
                            <p>и более дольщиков</p>
                        </div>
                    </div>
                    <div className='stat'>
                        <img src={kubok} alt="kubok" />
                        <div>
                            <h3>#1</h3>
                            <p>выбор года 2019</p>
                        </div>
                    </div>
                    <div className='stat'>
                        <img src={calendar} alt="calendar" />
                        <div>
                            <h3>7</h3>
                            <p>лет на рынке</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;