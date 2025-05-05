import React from 'react';
import logo from "../assets/cash-payment-icon-5.png"
import { NavLink } from 'react-router';

const Header = () => {
    const links =  <div className='flex gap-4'>
    <NavLink to="/">Home</NavLink>
    <NavLink to="/bills">My Bills</NavLink>
    <NavLink to="/profile">My Profile</NavLink>
    <NavLink to="/register">Register</NavLink>
    </div>
    return (
        <div className="navbar bg-base-100 shadow-sm">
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
          <img className='w-[70px] text-cyan-800' src={logo} alt="" />
          <a className="btn btn-ghost text-xl font-titletext-cyan-800 ">Zap Bill</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Button</a>
        </div>
      </div>
    );
};

export default Header;