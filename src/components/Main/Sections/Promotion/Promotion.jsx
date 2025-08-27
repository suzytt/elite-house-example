import React from 'react';
import Carousel from 'react-bootstrap/Carousel';
import './Promotion.css';

import promo from '../../../../assets/images/promo.png';


const Promotion = () => {
    return (
        <section className="promotion">
            <div className="container">
                <h2>Акции</h2>
                <Carousel
                    indicators={true}  // точки под слайдером
                    controls={true}    // стрелки
                    interval={null}    // автопрокрутка каждые 3 сек
                    pause="hover"      // пауза при наведении
                >
                    <Carousel.Item>
                        <img className="promo-img" src={promo} alt="Акция 1" />
                    </Carousel.Item>

                    <Carousel.Item>
                        <img className="promo-img" src={promo} alt="Акция 2" />
                    </Carousel.Item>

                    <Carousel.Item>
                        <img className="promo-img" src={promo} alt="Акция 3" />
                    </Carousel.Item>
                </Carousel>
            </div>
        </section>
    );
};

export default Promotion;