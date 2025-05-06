import React from 'react';
import Banner from './Banner';
import Carousel from './Carousel';
import IconCard from './IconCard';
import Services from '../components/Services';
import Marque from '../components/Marque';


const Home = () => {
    return (
        <div>
            <Marque></Marque>
            <Banner></Banner>
           <Carousel></Carousel>
           <IconCard></IconCard>
           <Services></Services>
        </div>
    );
};

export default Home;