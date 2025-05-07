import React, { useEffect, useState } from 'react';
import { GiCheckMark } from "react-icons/gi";

const Services = () => {
    const [services,setServices] = useState([]);

    useEffect(()=>{
        fetch("/services.json")
        .then(res=> res.json())
        .then(data=>setServices(data) )
    },[])
    return ( 
        <div className=' w-11/12 mx-auto'>
<div className='shadow mb-6 mt-6'>
            <h1 className='font-title font-semibold
             text-3xl text-center mt-6'>Our SerVices</h1>
             <p className='text-center pb-6'>
             ZapBill connects you to a wide range of essential services — from electricity and water to internet and education <br /> 
             all in one secure, easy-to-use platform. Pay your bills with confidence, speed, and total convenience.

             </p>
            </div>

            <div className=' grid grid-cols-1 lg:grid-cols-3 gap-6 text-white mb-8'>
            {
                services.map(service=>
                    <div className='p-2 shadow bg-gradient-to-l from-blue-950 to-gray-400 rounded-xl'>
                    <h1 className='text-center pt-4 text-xl pb-3'>{service.title}</h1>
                    <div className='flex gap-3'>
                        <div className='w-1/2 p-4 shadow-2xl'>
                        <img className='h-[200px] w-3/4 object-contain' src={service.image} alt="" />
                        </div>
                        
                        <ul>
                       {
                        service.features.map(feature=> <div className='w-[150px] flex'>
                   <li className='flex gap-1'><GiCheckMark  size={25}/>
                      {feature}</li>
                        </div>
                        )
                       }
                         </ul>
                    </div>

                    </div>
                )
            }
            </div>
            
           
            
        </div>
    );
};

export default Services;