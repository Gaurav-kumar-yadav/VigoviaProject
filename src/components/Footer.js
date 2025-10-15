
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white p-6 rounded-lg shadow-md mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-700 text-sm">
        <div>
          <p className="font-semibold mb-2">Vigovia Tech Pvt Ltd</p>
          <p>Registered Office: Hd-109 Cinnabar Hills,</p>
          <p>Links Business Park, Karnataka, India.</p>
        </div>
        <div>
          <p className="font-semibold mb-2">Contact</p>
          <p>Phone: +91-9504061112</p>
          <p>Email ID: Utkarsh@Vigovia.com</p>
          <p>CIN: U79110KA2024PTC191890</p>
        </div>
        <div className="flex justify-center md:justify-end lg:justify-start items-center md:col-span-2 lg:col-span-1">
          
          <img src="/Group 116.png" alt="Vigovia Logo" className="h-10 md:h-12" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;