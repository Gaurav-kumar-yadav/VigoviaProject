// src/components/Header.js
import React from 'react';

const Header = ({ travelerName = 'Rahul', itineraryType = 'Singapore', duration = '4 Days 3 Nights' }) => {
  return (
    <header className="mb-8 p-0">
      {/* Vigovia Logo Section */}
      <div className="bg-white p-4 rounded-t-lg shadow-md flex justify-center items-center">
        {/* Replace with your actual Vigovia logo image */}
        <img src="/Group 116.png" alt="Vigovia Logo" className="h-12 md:h-16" />
      </div>

      {/* Itinerary Banner Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-b-lg shadow-lg text-center relative overflow-hidden">
        {/* Abstract background elements for design */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx="20" cy="80" r="15" fill="currentColor" />
            <rect x="70" y="10" width="30" height="20" rx="5" fill="currentColor" />
            <path d="M0 0 L100 0 L100 20 L0 50 Z" fill="currentColor" />
          </svg>
        </div>

        <h2 className="relative z-10 text-xl md:text-2xl font-semibold mb-2">Hi, {travelerName}!</h2>
        <h1 className="relative z-10 text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
          {itineraryType} Itinerary
        </h1>
        <p className="relative z-10 text-lg md:text-2xl font-bold bg-white bg-opacity-20 px-4 py-2 rounded-full inline-block">
          {duration}
        </p>

        
        <div className="relative z-10 flex justify-center space-x-6 mt-4 text-white text-3xl">
          <span>✈️</span> 
          <span>🏨</span> 
          <span>🚗</span> 
          <span>🗺️</span> 
        </div>
      </div>
    </header>
  );
};

export default Header;