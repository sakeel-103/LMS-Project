import React from 'react';
import Footer from './Footer';
import Header from './Header';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="min-h-screen">
            <Header />

            <main className=" w-full mt-20">
                <div className="bg-white rounded-lg shadow-sm">
                    <Outlet />
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Layout;