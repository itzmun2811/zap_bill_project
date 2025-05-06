import React from 'react';
import logo from "../assets/img1.png"
import { FcElectricity } from "react-icons/fc";
import { FaHandHoldingWater } from "react-icons/fa";
import { FaFire } from "react-icons/fa";
import { FaInternetExplorer } from "react-icons/fa";
import Marquee from 'react-fast-marquee';

const Marque = () => {
    return (
        <div>
            <Marquee speed={100} className='w-11/12 mx-auto border-white shadow-2xl p-5 bg-gradient-to-tr from-gray-400 to-white mt-8'>

<div className='flex justify-center items-center space-x-4 text-blue-900'> 
<img className='w-[20px] mr-1 font-semibold' src={logo} alt="" />Pay Bills in Seconds with  
<span className='font-bold text-purple-800 ml-2 text-2xl'>Zap_Bill !!</span> 
Trusted • Fast • Secure • Anytime, Anywhere! 
<div className='flex '>
<span className='ml-4 mr-0'>Electricity</span><FcElectricity size={25}></FcElectricity>,
<span className='mr-0'>Water</span><FaHandHoldingWater size={25}>
</FaHandHoldingWater>,
Gas<FaFire size={25}></FaFire>,
Internet  <FaInternetExplorer size={20}></FaInternetExplorer>
  <span className='ml-2 font-semibold'> & More!!!!! 
    </span> 
</div>



</div>

</Marquee>
        </div>
    );
};

export default Marque;



{/* <Link to="/bills">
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
</Link> */}