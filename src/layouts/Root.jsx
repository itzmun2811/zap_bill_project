import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Root = () => {
    return (
        <div>
             <Header></Header>
             <div >
             <Outlet></Outlet>
             </div>
            
            <Footer></Footer>
           
        </div>
    );
};

export default Root;