import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
    const {user} =use(AuthContext)
    return (
        <div className='w-11/12 mx-auto p-12 shadow flex flex-col justify-center items-center'>
        
            <img src={user.photoURL} alt="" />
            <h1 className='font-semibold gap-1 text-teal-800'>Name:{user.displayName}</h1>
            <h1 className='font-semibold text-blue-600'>Email:{user.email}</h1>
            
        </div>
    );
};

export default Profile;