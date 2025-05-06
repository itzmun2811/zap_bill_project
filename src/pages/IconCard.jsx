import React from 'react';
import card1 from "../assets/card1.jpg"
import card2 from "../assets/wasa.jpg"
import card3 from "../assets/card3.png"
import card4 from "../assets/WZPDCL-Logo.webp"
import Marquee from 'react-fast-marquee';
import { Link } from 'react-router';

const IconCard = () => {
    return (
        <div className='w-11/12 mx-auto mt-12'>
          <div className='shadow mb-10 mt-6 pb-10 '>
            <h1 className='font-title font-semibold
             text-3xl text-center mt-12 pt-10'>Simplify Your Billing Method </h1>
             <p className='text-center pb-10'>Click A Card to Pay Bill</p>


 <div className='grid grid-cols-1 lg:grid-cols-4'>
<div className='shadow-2xl p-5 bg-gradient-to-r from-blue-950 to-white'>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card1} alt="" />
</Link>
</div>

<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card3} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card2} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card4} alt="" />
</Link>
</div>
</div>
        </div>
    );
};

export default IconCard;