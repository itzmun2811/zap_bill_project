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

<Marquee className=' border-white shadow-2xl p-5 bg-gradient-to-r from-blue-950 to-white'>


<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card1} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card3} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card2} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card4} alt="" />
</Link>

</Marquee>



             {/* <div className='grid grid-cols-1 lg:grid-cols-4'> */}
             {/* <marquee width="100%" direction="right" height="100px" scrollamount="5" behavior="scroll">
               <img className='w-[200px] mb-5 mx-4' src={card1} alt="" />
               <img className='w-[200px] mb-5 mx-4' src={card2} alt="" />
            </marquee> */}
             
             
             {/* </div> */}
             {/* <marquee width="60%" direction="right" height="100px">
             <div className='mb-8 pb-8'>
                <img className='w-[200px] mb-5' src={card3} alt="" />
             </div>
</marquee>
             <marquee width="60%" direction="right" height="100px">
             <div className='mb-8 pb-8'>
                <img className='w-[200px] mb-5' src={card4} alt="" />
             </div>
</marquee> */}
             
            </div>
        </div>
    );
};

export default IconCard;