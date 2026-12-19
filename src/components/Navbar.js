import React from 'react';
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const Navbar = () => {
  return (
    <nav className="bg-white text-black p-4 flex justify-between items-center shadow-lg">
      <div className="flex items-center">
        <img 
          src={logo}
          className='w-10 h-10 mr-2'
        />
        <span className="text-xl font-bold">JV</span>
      </div>

      <div className="flex space-x-6">
        <a href="#" className="text-sm font-medium hover:text-gray-300 transition-colors">JV GROUP</a>
        <a href="#" className="text-sm font-medium hover:text-gray-300 transition-colors">JV TREUHAND</a>
        <a href="#" className="text-sm font-medium hover:text-gray-300 transition-colors">JV ENGINEERING</a>
        <a href="#" className="text-sm font-medium hover:text-gray-300 transition-colors">JVA</a>
      </div>
    </nav>
  );
};

export default Navbar;