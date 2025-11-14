
import React from 'react';
import { StethoscopeIcon } from './icons/StethoscopeIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 shadow-sm sticky top-0 z-50 backdrop-blur-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <StethoscopeIcon className="h-8 w-8 text-cyan-600" />
          <span className="text-2xl font-bold text-gray-800">Vitalis</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-600 hover:text-cyan-600 transition-colors">Home</a>
          <a href="#" className="text-gray-600 hover:text-cyan-600 transition-colors">Services</a>
          <a href="#" className="text-gray-600 hover:text-cyan-600 transition-colors">About Us</a>
          <a href="#" className="text-gray-600 hover:text-cyan-600 transition-colors">Contact</a>
        </nav>
        <button className="hidden md:block bg-cyan-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-cyan-700 transition-colors shadow">
          Book Now
        </button>
        <button className="md:hidden text-gray-700">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
