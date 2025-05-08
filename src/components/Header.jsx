import React, { use } from 'react';
import logo from "../assets/img1.png"
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
   const {user,setUser,signOutUser,balance}=use(AuthContext);
   const navigate = useNavigate();


   
   const handleSignOut=()=>{
    signOutUser()
    .then(()=>{
     console.log("no user")
     setUser(null);
    })
   .catch(()=>{
  console.log("ctach error")
   })
  
   navigate('/login');
   
   }

    const links =  <div className='flex gap-4'>
    <NavLink className="font-semibold text-blue-950" to="/">Home</NavLink>
    <NavLink className="font-semibold text-blue-950" to="/bills">My Bills</NavLink>
    <NavLink className="font-semibold text-blue-950" to="/profile">My Profile</NavLink>
    
   
    </div>
    return (
        <div className="navbar rounded shadow-xl w-11/12 mx-auto p-1 bg-gradient-to-r  from-base-200 to-blue-900 ... ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
             {links}
            </ul>
          </div>
         <div className='flex gap-0 items-center justify-center'>
         <img className='w-[70px] text-cyan-800' src={logo} alt="" />
         <a className="btn btn-ghost text-xl font-title text-black ">
            Zap_Bill</a>
            
         </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end gap-2 mr-2">

        {user ? 
    
  (<div className="dropdown dropdown-end">
  <div tabIndex={0} role="button" className=" w-[80px] m-1 ">
    
    <img className='w-[80px] p-4 rounded-full' src={user.photoURL} alt="" />
    
  </div>
  <ul tabIndex={0} className="dropdown-content menu bg-gray-400 rounded-box
   z-1 w-[180px] p-4 mb-4 pb-4 text-white shadow-sm">
    <li>{user.displayName}</li>
    <li className='border-b pb-4'>{user.email}</li>
    <li>Balance = {balance} tk</li>
    <li>
    <button onClick={() => 
            handleSignOut()} className='btn btn-primary 
     text-white mt-2 '>Logout</button>

    </li>
  </ul>
   </div>  )            : 
   
   <>
         <Link to="/login"> <button className='btn btn-secondary
             btn-outline text-white'>Login</button></Link>

         <Link to="/register"> <button className=
        'btn btn-secondary btn-outline text-white'>Register</button></Link>
</>
    
    
    }



        </div>
      </div>
    );
};

export default Header;