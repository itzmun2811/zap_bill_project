import React from 'react';

const Banner = () => {
    return (
        <div className='w-11/12 mx-auto mt-8 pt-4 bg-gradient-to-r from-blue-950 to-cyan-800 ... shadow-2xl'>
           <div className='p-10 space-y-4'>
           <h1 className='font-title font-semibold
             text-3xl text-white'>Simplify your financial life <br /> with real-time tracking, auto-reminders,
             <br /> and seamless payments.</h1>
             <p className='text-base-300'>
             Make fast, secure payments directly through the app. <br />
             Choose from one-time payments or set up auto-pay to save time and avoid late fees.
             </p>
              <button className='btn btn-outline btn-secondary p-4 mb-4 text-white'>Learn More</button>
           </div>
            
        </div>
    );
};

export default Banner;