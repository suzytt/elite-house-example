import React from 'react';
import './Partners.css'
import barter from '../../../../assets/images/бартер.png'

const Partners = () => {
    const partners = [barter, barter, barter, barter, barter]

    return (
        <section className="partners">
            <div className="container">
                <h2>Партнёры</h2>
                <div className="wrapper_pics">
                    {partners.map((item, index) => (
                        <div className="partner_item" key={index}>
                            <img src={item} alt="barter" />
                            <div className="overlay">
                                <span>Подробнее</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Partners;
