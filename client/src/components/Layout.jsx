import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="bg-slate-900 text-white min-h-screen">
            <Navbar />
            <main className="max-w-screen-xl mx-auto px-4 md:px-8">
                {children}
            </main>
        </div>
    );
};

export default Layout;
