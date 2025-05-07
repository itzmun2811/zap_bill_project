import React from 'react';
import Banner from './Banner';
import Carousel from './Carousel';
import IconCard from './IconCard';
import Services from '../components/Services';
import Marque from '../components/Marque';
import FaqSection from './FaqSection';
import Reviews from './Reviews';


const Home = () => {
    return (
        <div>
            <Marque></Marque>
            <Banner></Banner>
           <Carousel></Carousel>
           <IconCard></IconCard>
           <Services></Services>
           <FaqSection></FaqSection>
           <Reviews></Reviews>
        </div>
    );
};

export default Home;