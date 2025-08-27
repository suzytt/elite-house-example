import React, { useState } from 'react';
import './Objects.css';
import pic1 from '../../../../assets/images/1.png';
import metka from '../../../../assets/images/метка2.png';
import geo from '../../../../assets/images/метка.png';
import pic2 from '../../../../assets/images/2.png';
import pic3 from '../../../../assets/images/3.png';
import pic4 from '../../../../assets/images/4.png';
import pic5 from '../../../../assets/images/5.png';
import pic6 from '../../../../assets/images/6.png';

const Objects = () => {
    const [activeTab, setActiveTab] = useState('Новые');

    const tabs = ['Новые', 'Строящиеся', 'Завершенные'];

    return (
        <section className="objects">
            <div className="container">
                <nav className="objects-nav">
                    <h2>Объекты</h2>
                    <ul className="objects-tabs">
                        {tabs.map(tab => (
                            <li key={tab}>
                                <a
                                    href="#"
                                    className={`menu_choise ${activeTab === tab ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>



                <div className='cards'>
                    <div className='card'>
                        <img className='photo' src={pic1} alt="Александрия" />
                        <div className='name'>
                            <h4>Александрия</h4>
                            <img src={metka} alt="logo" />
                        </div>
                        <div className='add'>
                            <img src={geo} alt="geo" />
                            <p>ул.Токтогула/Исанова</p>
                        </div>
                    </div>

                    <div className='card'>
                        <img className='photo' src={pic2} alt="Эль Классик" />
                        <div className='name'>
                            <h4>Эль Классик</h4>
                            <img src={metka} alt="logo" />
                        </div>
                        <div className='add'>
                            <img src={geo} alt="geo" />
                            <p>ул. Коенкозова/Чуйкова</p>
                        </div>
                    </div>

                    <div className='card'>
                        <img className='photo' src={pic3} alt="Эль Классик Плюс" />
                        <div className='name'>
                            <h4>Эль Классик Плюс</h4>
                            <img src={metka} alt="logo" />
                        </div>
                        <div className='add'>
                            <img src={geo} alt="geo" />
                            <p>ул.Коенкозова/Чуйкова</p>
                        </div>
                    </div>

                    <div className='card'>
                        <img className='photo' src={pic4} alt="Итальянский квартал" />
                        <div className='name'>
                            <h4>Итальянский квартал</h4>
                            <img src={metka} alt="logo" />
                        </div>
                        <div className='add'>
                            <img src={geo} alt="geo" />
                            <p>ул.С.Батора/А.Токомбаева</p>
                        </div>
                    </div>

                    <div className='card'>
                        <img className='photo' src={pic5} alt="Асанбай ордо" />
                        <div className='name'>
                            <h4>Асанбай ордо</h4>
                            <img src={metka} alt="logo" />
                        </div>
                        <div className='add'>
                            <img src={geo} alt="geo" />
                            <p>ул.С.Батора/А.Токомбаева</p>
                        </div>
                    </div>

                    <div className='card'>
                        <img className='photo' src={pic6} alt="Континенталь" />
                        <div className='name'>
                            <h4>Континенталь</h4>
                            <img src={metka} alt="logo" />
                        </div>
                        <div className='add'>
                            <img src={geo} alt="geo" />
                            <p>ул. Элебаева/Кулатова</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Objects;