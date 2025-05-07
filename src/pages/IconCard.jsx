import React from 'react';
import { Link } from 'react-router';

import card1 from "../assets/card1.jpg"
import card2 from "../assets/wasa.jpg"
import card3 from "../assets/card3.png"
import card4 from "../assets/WZPDCL-Logo.webp"
import card5 from "../assets/titas-gas-logo-01.jpg"
import card6 from "../assets/jalalabad gas.jpg"
import card7 from "../assets/bkash.webp"
import card8 from "../assets/nagad.png"
import card9 from "../assets/banglalink.jpeg"
import card10 from "../assets/robi.jpg"
import card11 from "../assets/BGDCL.png"
import card12 from "../assets/rocket-pin-change.jpg"



const IconCard = () => {
    return (
        <div className='w-11/12 mx-auto mt-4'>
          <div className='shadow mb-10 mt-4 pb-10 '>
            <h1 className='font-title font-semibold
             text-3xl text-center mt-4 pt-6'>Simplify Your Billing Method </h1>
             <p className='text-center pb-10'>Click A Card to Pay Bill</p>


 <div className='grid grid-cols-1 lg:grid-cols-4  '>
<div className=' '>
<Link to="/billDetails/:id">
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
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card5} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card6} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card7} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card8} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card9} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card10} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card11} alt="" />
</Link>
<Link to="/bills">
<img className='w-[200px] object-contain mb-5 mx-4' src={card12} alt="" />
</Link>

</div>
</div>
        </div>
    );
};

export default IconCard;