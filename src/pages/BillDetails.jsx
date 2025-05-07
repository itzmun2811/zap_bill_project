import React from 'react';
import { useLoaderData } from 'react-router';
import { useParams } from 'react-router';

const BillDetails = () => {
    const {id} = useParams();
    const data = useLoaderData();
    console.log(data)
    console.log(id)
    const singleBill =data.find(bill=>bill.id == id);
    return (
        <div className='w-11/12 mx-auto mb-16 pb-8 pt-8'>
           <h1 className='font-title font-semibold
             text-3xl text-center mt-2 pt-2'>Single Bill Details:</h1>
             <div className='flex p-20 gap-6 justify-center items-center  bg-gray-500'>
                <div className='relative w-[300px] h-[200px]'>

                <img className='w-full h-full '
              src={singleBill.organization_img} alt="" />
        
           <div className='absolute right-2 bottom-[-15px] shadow'>
        <img className='w-[80px] h-[80px]  object-contain' src={singleBill.icon} alt="" />
           </div>
                </div>
                {/* text */}
                <div>
               <h1>{singleBill.organization}</h1>
               <p>{singleBill.bill_type}</p>
               <br />
               <p>Amount:{singleBill.amount}</p>
               <br />
             <h1>Due Date:{singleBill.date}</h1>
             <br />
             <button className='btn'>PAY bill</button>
                </div>
             </div>

        </div>
    );
};

export default BillDetails;