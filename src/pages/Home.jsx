import React from 'react';
import Banner from './Banner';
import Carousel from './Carousel';
import IconCard from './IconCard';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
           <Carousel></Carousel>
           <IconCard></IconCard>
        </div>
    );
};

export default Home;