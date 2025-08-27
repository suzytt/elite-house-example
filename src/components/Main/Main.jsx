import React from 'react';
import About from './Sections/About/About';
import './Main.css'
import Objects from './Sections/Objects/Objects';
import Promotion from './Sections/Promotion/Promotion';
import Media from './Sections/Media/Media';
import Office from './Sections/Office/Office';
import Partners from './Sections/Patners/Partners';

const Main = () => {
    return (
        <div>
            <About />
            <Objects />
            <Promotion />
            <Media />
            <Office />
            <Partners />
        </div>
    );
};

export default Main;