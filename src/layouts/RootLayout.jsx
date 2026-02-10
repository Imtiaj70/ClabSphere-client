
import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Pages/Shared/Footer';
import Navbar from '../Pages/Shared/Navbar';

// import Navbar from '../components/shared/Navbar';
// import Footer from '../components/shared/Footer';

const RootLayout = () => {
    return (
        <div className='flex flex-col min-h-screen '>
            
            {/* <Navbar/> */}
            <div className='flex-1'>
                <Navbar></Navbar>
                <Outlet/>
                <Footer></Footer>
            </div>
            
            {/* <Footer/> */}

        </div>
    );
};

export default RootLayout;