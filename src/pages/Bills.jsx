import React from 'react';
import { Navigate } from 'react-router';
import { Link, useLoaderData } from 'react-router';

const Bills = () => {
    const billData =useLoaderData();
    return (
        <div>
           <h1 className='font-title font-semibold
             text-3xl text-center mt-2 pt-2'>Your Total Bills Are Here</h1>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 justify-center items-center'>
            {
                billData.map(bill=>
                    <div>

                        <div className="card">
 
  <div className="card-body w-11/12 mx-auto mt-8 mb-8 p-4 rounded-3xl items-center text-center bg-gradient-to-tl from-purple-900 to-white ">
  <figure className="p-4 pt-4">
    <img
      src={bill.icon}
      alt="Shoes"
      className="rounded-xl w-[100px] p-4 shadow" />
  </figure>

    <div className='flex'>
    
        <h2 className="card-title">Type of Bill : {bill.bill_type}</h2>
    </div>
  
    <h2 className="card-title">Organization:{bill.organization}</h2>
   
    <h2 className="card-title">Amount To Pay:{bill.amount}</h2>
    <h2 className="card-title">Due-Date : {bill.date}</h2>
   
    <div className="card-actions">
        <Link to={`/billdetails/${bill.id}`}>
        <button className="btn btn-primary">Pay Bill</button>
        </Link>
     
    </div>
  </div>
</div>
                    </div>
                )
            }
            </div>
           
        </div>
    );
};

export default Bills;