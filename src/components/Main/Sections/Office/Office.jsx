import React from 'react';
import './Office.css';
import point from '../../../../assets/images/point.png';
import map from '../../../../assets/images/map.png';
import add from '../../../../assets/images/add.png';

const Office = () => {
    return (
        <section className='office'>
            <div className='container'>
                <h2>Наши офисы</h2>
            </div>

            <div className="map-wrapper">
                <img className='map' src={map} alt="map" />

                <img className='point point-1' src={point} alt="point" />
                <img className='point point-2' src={point} alt="point" />
                <img className='point point-3' src={point} alt="point" />

                <img className='address-card' src={add} alt="address" />
            </div>
        </section>
    );
};

export default Office;