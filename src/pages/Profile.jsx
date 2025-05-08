import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { BiEdit } from 'react-icons/bi';
import { useNavigate } from 'react-router';

const Profile = () => {
    const {user,updatedName,updatedPhoto} =use(AuthContext);

    const navigate =useNavigate();


    const handleUpdateProfile =()=>{
        navigate("/updateProfile")
}
    return (
        <div className='w-11/12 mx-auto p-12 shadow flex flex-col justify-center items-center'>
            <div className='relative pb-4'>
                  <div >
                    <img className='rounded-full' src={updatedPhoto || user?.photoURL} alt="" />
                    </div>   : 
               
                
        
           <div className='absolute right-[5px] bottom-[40px]'>
            <button onClick={handleUpdateProfile}><BiEdit className=' bg-gray-400 rounded-full w-[30px] ' 
            size={25}></BiEdit> </button>
            
           </div>
            </div>
            
            <h1 className='font-semibold gap-1 text-teal-800 pt-4'>Name :
                {updatedName || user?.displayName}  
                
                
                
                

            </h1>
            <h1 className='font-semibold text-blue-600'>Email:{user.email}</h1>
          
        </div>
    );
};

export default Profile;