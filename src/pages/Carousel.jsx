import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import bank1 from "../assets/bank1.jpg"
import bank2 from "../assets/bank2.jpg"
import bank3 from "../assets/bank3.jpg"
import bank4 from "../assets/Premier-Bank-Limited.jpg"
import bank5 from "../assets/City-Bank.jpg"
import { RxDotFilled } from "react-icons/rx";


const Carousel = () => {
    return (
        <div className='mb-8 pb-8'>
            <div className='shadow mb-6 mt-6 w-4/5 md:w-full'>
            <h1 className='font-title font-semibold
             text-3xl text-center mt-6'>Our Trustworthy Partners</h1>
             <p className='text-center pb-6'>
             Our collaborations reflect our commitment to trust, transparency, and nationwide service coverage.
             </p>
            </div>
<Swiper
  modules={[Autoplay]}
  spaceBetween={30}
  slidesPerView={1}
  autoplay={{delay:3000}}

  className="md:h-72 bg-gradient-to-r to-blue-950 from-white  md:w-11/12 mx-auto mt-10 pt-10 mb-14 pb-12"
> 
  {/* swipe-1 */}
  <SwiperSlide>
    <div className='flex flex-col md:flex-row  justify-center pb-6 md:mb-12'>
    <div>
    <img src={bank1} alt="" className=" w-[500px] mx-auto md:mx-10 object-contain pb-3 md:pb-20 md:mb-20 md:px-8 pt-4 " />
 </div>



<div className="card w-[400px] md:h-64 bg-gradient-to-t from-cyan-900 to-white shadow mt-4  pb-3 mb-6">
  <div className="card-body rounded-3xl">
  
  <h1 className='text-2xl text-center font-semibold text-cyan-800'>BRAC Bank</h1>
  <h3>Key Features:</h3>
    <ul className=" flex flex-col gap-2 text-xs w-[400px]  ">
      <li className='flex'> 
      <RxDotFilled />
      <p>Savings and current accounts for individuals and businesses.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
    <p>Credit and debit cards with online payment and EMI features.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
      <p>Mobile and internet banking for easy digital transactions.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
       <p>Utility bill payment services including electricity and water.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
        <p>
        Fixed deposit and DPS schemes with competitive returns.
        </p>
      </li>
    </ul>  
    <a className='text-center' href="https://www.agranibank.org/" target="_blank" >
  <button className='btn w-2/5 mt-3 mx-auto mb-2 p-1'>
  Explore</button>
    </a>

    
  </div>
</div>







  </div>
   
    
    
    
    </SwiperSlide>
    
{/* swipe-2 */}
    <SwiperSlide>
    <div className='flex flex-col md:flex-row justify-center pb-6 mb-12'>
    <div>
    <img src={bank3} alt="" className="w-[600px] md:mx-10 object-contain md:pb-20 md:mb-20 md:px-8 pt-4 " />
 </div>



<div className="card w-[450px] h-64 bg-gradient-to-t from-green-900 to-white shadow mt-4  pb-3 mb-6">
  <div className="card-body rounded-3xl">
  
  <h1 className='text-2xl text-center font-semibold text-cyan-800'>Islami Bank Bd Ltd </h1>
  <h3>Key Features:</h3>
    <ul className=" flex flex-col gap-2 text-xs w-[450px]  ">
      <li className='flex'> 
      <RxDotFilled />
      <p>Digital services via CellFin app for mobile banking, utility bill pay, and fund transfer.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
    <p>Foreign remittance services in partnership with global exchange houses.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
      <p>Extensive nationwide network with over 380 branches and 700+ ATMs.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
       <p>Hajj and Umrah savings schemes with dedicated services.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
        <p>
        Shariah-compliant banking system with no interest-based transactions.
        </p>
      </li>
    </ul>
    <a className='text-center' href="https://www.islamibankbd.com/" target="_blank" >
  <button className='btn w-2/5 h-[40px] mt-0 p-2 mx-auto mb-1 '>
  Explore</button>
    </a>
  </div>
</div>
</div>
   
    
    
    
    </SwiperSlide>

    {/* SWIPE 3 */}
    <SwiperSlide>
    <div className='flex flex-col md:flex-row justify-center pb-6 mb-12'>
    <div>
    <img src={bank2} alt="" className="w-[580px] md:mx-10 object-contain md:pb-20 md:mb-20 md:px-8 pt-8 " />
 </div>



<div className="card w-[450px] h-64 bg-gradient-to-t from-gray-500 to-white shadow mt-4  pb-3 mb-6">
  <div className="card-body rounded-3xl">
  
  <h1 className='text-2xl text-center font-semibold text-cyan-800'>Dutch Bangla Bank</h1>
  <h3>Key Features:</h3>
    <ul className=" flex flex-col gap-2 text-xs w-[4500px]  ">
      <li className='flex'> 
      <RxDotFilled />
      <p>Pioneer in mobile banking with Rocket (DBBL’s mobile financial service).</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
    <p>Utility bill payments including electricity, gas, water, and more.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
      <p>Visa and Mastercard debit/credit cards with online and POS support.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
       <p>Foreign remittance services through global exchange partnerships.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
        <p>
        Extensive ATM network with over 5,000 machines nationwide.
        </p>
      </li>
    </ul>
    <a className='text-center' href="https://www.dutchbanglabank.com/" target="_blank" >
  <button className='btn w-2/5 mt-3 mx-auto mb-2 p-1'>
  Explore</button>
    </a>
    
  </div>
</div>
</div>
</SwiperSlide>
 {/* swipe 4 */}

 <SwiperSlide>
    <div className='flex flex-col md:flex-row justify-center pb-6 mb-12'>
    <div>
    <img src={bank4} alt="" className="w-[350px] md:mx-10 object-contain md:pb-20 md:mb-20 md:px-8 pt-2 " />
 </div>



<div className="card w-[450px] h-64 bg-gradient-to-t from-teal-800 to-white shadow mt-4  pb-3 mb-6">
  <div className="card-body rounded-3xl">
  
  <h1 className='text-2xl text-center font-semibold text-cyan-800'>Premier Bank Limited</h1>
  <h3>Key Features:</h3>
    <ul className=" flex flex-col gap-2 text-xs w-[450px]  ">
      <li className='flex'> 
      <RxDotFilled />
      <p>Full-service retail and corporate banking tailored for individual and business needs.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
    <p>Wide range of savings, current, and deposit accounts with flexible terms.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
      <p>Utility bill payment services through online and branch channels.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
       <p>Student banking and education loans for tuition and overseas study.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
        <p>
        Strong customer support and nationwide branch/ATM network.
        </p>
      </li>
    </ul>
    <a className='text-center' href="https://premierbankltd.com/pbl/" target="_blank" >
  <button className='btn w-2/5 mt-3 mx-auto mb-2 p-1'>
  Explore</button>
    </a>
  </div>
</div>
</div>
</SwiperSlide>

 {/* swipe 5 */}
 <SwiperSlide>
    <div className='flex flex-col md:flex-row justify-center pb-6 mb-12'>
    <div>
    <img src={bank5} alt="" className="w-[500px] md:mx-10 object-contain md:pb-20 md:mb-20 md:px-8 pt-6 " />
 </div>



<div className="card w-[490px] h-64 bg-gradient-to-t from-red-600 to-white shadow mt-4  pb-3 mb-6">
  <div className="card-body rounded-3xl">
  
  <h1 className='text-2xl text-center font-semibold text-cyan-800'>City Bank </h1>
  <h3>Key Features:</h3>
    <ul className=" flex flex-col gap-2 text-xs w-[490px]  ">
      <li className='flex'> 
      <RxDotFilled />
      <p> Exclusive partner of American Express in Bangladesh, offering premium card services..</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
    <p>Pay electricity, gas, water, and other bills through Citytouch or online.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
      <p>Award-winning mobile and internet banking platform for seamless transactions.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
       <p> Fixed deposits, DPS, and specialized saving accounts with competitive rates.</p>
      </li>
      <li className='flex'> 
      <RxDotFilled />
       
        <p>
        Trade finance, LC issuance, project funding, and treasury solutions.
        </p>
      </li>
    </ul>
    <a className='text-center' href="https://www.citybankplc.com/home" target="_blank" >
  <button className='btn w-2/5 mt-3 mx-auto mb-2 p-1'>
  Explore</button>
    </a>
  </div>
</div>
</div>
</SwiperSlide>
</Swiper>
        </div>
    );
};


export default Carousel;



 {/* <SwiperSlide><img src={bank2} alt="" className="w-full h-full object-contain pb-6 mb-14 pt-10" /></SwiperSlide>
  <SwiperSlide><img src={bank3} alt="" className="w-full h-full object-contain pb-6 mb-14 pt-10" /></SwiperSlide>
  <SwiperSlide><img src={bank4} alt="" className="w-full h-full object-contain pb-6 mb-14 pt-10" /></SwiperSlide>
  <SwiperSlide><img src={bank5} alt="" className="w-full h-full object-contain pb-6 mb-14 pt-10" /></SwiperSlide> */}





