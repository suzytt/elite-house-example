import React from 'react';
import './Media.css';
import Carousel from 'react-bootstrap/Carousel';
import media1 from '../../../../assets/images/media1.png';
import media2 from '../../../../assets/images/media2.png';
import media3 from '../../../../assets/images/media3.png';

const Media = () => {
    return (
        <section className="media">
            <div className="container">
                <h2>Медиа</h2>
                <Carousel
                    indicators={true}
                    controls={true}
                    interval={null}
                    pause="hover"
                >
                    <Carousel.Item>
                        <div className="d-flex gap-5 justify-content-center">
                            <div className='card'>
                                <img className="media-img" src={media1} alt="Акция 1" />
                                <h3>Новые офисы</h3>
                                <p>Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более...</p>
                                <span className="media-date">22.10.2020</span>
                            </div>
                            <div className='card'>
                                <img className="media-img" src={media2} alt="Акция 2" />
                                <h3>Новые офисы</h3>
                                <p>Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более...</p>
                                <span className="media-date">22.10.2020</span>
                            </div>
                            <div className='card'>
                                <img className="media-img" src={media3} alt="Акция 3" />
                                <h3>Новые офисы</h3>
                                <p>Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более...</p>
                                <span className="media-date">22.10.2020</span>
                            </div>
                        </div>
                    </Carousel.Item>
                    <Carousel.Item>
                        <div className="d-flex gap-5 justify-content-center">
                            <div className='card'>
                                <img className="media-img" src={media1} alt="Акция 1" />
                                <h3>Новые офисы</h3>
                                <p>Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более...</p>
                                <span className="media-date">22.10.2020</span>
                            </div>
                            <div className='card'>
                                <img className="media-img" src={media2} alt="Акция 2" />
                                <h3>Новые офисы</h3>
                                <p>Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более...</p>
                                <span className="media-date">22.10.2020</span>
                            </div>
                            <div className='card'>
                                <img className="media-img" src={media3} alt="Акция 3" />
                                <h3>Новые офисы</h3>
                                <p>Сайт рыбатекст поможет дизайнеру, верстальщику, вебмастеру сгенерировать несколько абзацев более...</p>
                                <span className="media-date">22.10.2020</span>
                            </div>
                        </div>
                    </Carousel.Item>
                </Carousel>
            </div>
        </section>
    );
};

export default Media;