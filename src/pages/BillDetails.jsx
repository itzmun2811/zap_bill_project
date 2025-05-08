import React, { use, useState } from 'react';
import { useLoaderData, useNavigate} from 'react-router';
import { useParams } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';

const BillDetails = () => {
    const {balance,setBalance} =use(AuthContext);
    const [paid,setPaid] =useState(false);
    const navigate = useNavigate();
    const {id} = useParams();
    const data = useLoaderData();
     
    
    const singleBill =data.find(bill=>bill.id == id);
    const handleBillPayment =()=>{
     
     
        if(!paid){
            const newBalance = balance -(singleBill.amount);
            setBalance(newBalance);
            setPaid(true);
            Swal.fire({
                title: "Transaction complete. Thank you for your payment.",
                icon: "success",
                draggable: true
              })
        }
        
       
        
          else{
            Swal.fire({
                title: "Already Payment done!!!",
                icon: "error",
                draggable: true
              })
              setBalance(10000);
           navigate("/bills")
          }
          
    }
    return (
        <div className='w-11/12 mx-auto mb-16 pb-8 pt-8'>
           <h1 className='font-title font-semibold
             text-3xl text-center mt-2 pt-2'>Single Bill Details:</h1>
             <div className='flex flex-col md:flex-row p-20 gap-6 justify-center items-center  bg-gray-500'>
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
             <button onClick={()=>handleBillPayment()} className='btn'>PAY bill</button>
                </div>
             </div>

        </div>
    );
};

export default BillDetails;