import React from 'react';
import banner from "..//assets/wire-transfer-young-man-using-his-smartphone-laptop-banking-transaction-some-payments.jpg"



const Banner = () => {
    return (
        <div className='w-11/12 rounded mx-auto mt-8 pt-4 bg-gradient-to-r from-blue-950 to-white... shadow-2xl'>
           <div className="flex flex-col lg:flex-row justify-between">
           <div className='p-10 space-y-4 w-1/2'>
           <h1 className='font-title font-semibold
             text-3xl text-white'>Simplify your financial life <br /> with real-time tracking, auto-reminders,
             <br /> and seamless payments.</h1>
             <p className='text-base-300'>
             Make fast, secure payments directly through the app. <br />
             Choose from one-time payments or set up auto-pay to save time and avoid late fees.
             </p>
              <button className='btn btn-outline btn-secondary p-4 mb-4 text-white'>Learn More</button>
           </div>



         <div className='w-3/5  rounded-3xl p-5 shadow-xl m-6'>
            <div className='flex flex-col gap-2'>
                {/* 1 */}
                <figure className="diff aspect-16/9" tabIndex={0}>
  <div className="diff-item-1" role="img" tabIndex={0}>
    <img alt="daisy" src={banner} />
  </div>
  <div className="diff-item-2" role="img">
    <img
      alt="daisy"
      src={banner} />
  </div>
  <div className="diff-resizer"></div>
</figure>



                {/* 2 */}
                
            </div>
           </div>
           {/* <div real className='w-1/2 rounded-3xl p-5 shadow-xl m-6'>
            <img className='p-4 rounded mb-2' src={banner} alt="" />
           </div> */}
           </div>
     
            
        </div>
    );
};

export default Banner;

