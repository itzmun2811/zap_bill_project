import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';

const Bills = () =>{
    const billData = useLoaderData();
    const [filteredBill, setFilteredBill] = useState(billData);
    const [selectedBill, setSelectedBill] = useState("All");
  
    const handlefilteredBill = (e) => {
      const selected = e.target.value;
      setSelectedBill(selected);
  
      if (selected === "All") {
        setFilteredBill(billData);
      } else {
        const filtered = billData.filter(
          (bill) => bill.bill_type.toLowerCase() === selected.toLowerCase()
        );
        setFilteredBill(filtered);
      }
    };
  
    console.log(selectedBill);
  
    return (
      <div>
        <h1 className="font-title font-semibold text-xl md:text-3xl text-center mt-2 pt-2">
          Your Total Bills Are Here
        </h1>
  
        <select
          onChange={handlefilteredBill}
          value={selectedBill}
          className=" w-3/5 md:w-11/12 mx-auto p-2 border rounded"
        >
          <option value="All">All</option>
          <option value="electricity">Electricity</option>
          <option value="water">Water</option>
          <option value="gas">Gas</option>
          <option value="internet">Internet</option>
          <option value="tuition">Tuition</option>
          <option value="credit card bill">Credit Card</option>
          <option value="mobile recharge">Mobile Recharge</option>
          <option value="tv subscription">TV</option>
          <option value="home rent">Rent</option>
        </select>
  
        <div className="grid grid-cols-1 gap-4 ">
          {
          filteredBill.map((bill) => (
            <div className=" md:w-11/12 mx-auto mt-8 mb-8 flex justify-center">
              <div className=" p-4 rounded-3xl items-center text-center bg-gradient-to-tl from-purple-900 to-white">
             

<div className='flex flex-col md:flex-row justify-around items-center'>
<div className=' md:px-10 py-2 md:py-8'>
               <div className="relative w-[300px] h-[200px] mx-auto mb-4">
                  <img
                    className="w-full h-full object-cover rounded-xl"
                    src={bill.organization_img}
                    alt={bill.organization}
                  />
                  <div className="absolute right-2 bottom-[-15px] shadow">
                    <img
                      className="w-[80px] h-[80px] object-contain"
                      src={bill.icon}
                      alt="icon"
                    />
                  </div>
                </div>
               </div>
  
             <div>
             <h2 className="card-title">Type of Bill: {bill.bill_type}</h2>
                <h2 className="card-title">Organization: {bill.organization}</h2>
                <h2 className="card-title">Amount To Pay: {bill.amount}</h2>
                <h2 className="card-title">Due Date: {bill.date}</h2>
  
                <div className="card-actions mt-4">
                  <Link to={`/billdetails/${bill.id}`}>
                    <button className="btn btn-primary">Details</button>
                  </Link>
                </div>
             </div>

</div>





              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };


export default Bills;


