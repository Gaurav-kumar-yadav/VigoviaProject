
import React from 'react';

import { Plane, CalendarDays } from 'lucide-react';


const FlightRow = ({ date, flightDetails }) => (
  <div className="group relative grid grid-cols-1 md:grid-cols-[1fr_2fr] items-center py-5 px-4 md:px-6 rounded-xl transition-all duration-300 hover:bg-purple-50 hover:shadow-sm border border-transparent hover:border-purple-200">
    
    <div className="flex items-center justify-center md:justify-start mb-3 md:mb-0">
      <div className="flex items-center text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
        <CalendarDays className="h-4 w-4 mr-1" />
        <span className="text-sm font-semibold">{date}</span>
      </div>
      <div className="mx-3 text-purple-500 group-hover:translate-x-1 transition-transform duration-300">
        <Plane className="h-5 w-5" />
      </div>
    </div>

    
    <div className="text-center md:text-left">
      <p className="text-gray-800 font-medium text-base leading-snug">
        {flightDetails}
      </p>
    </div>
  </div>
);

const FlightSummary = ({ flights }) => {
  return (
    <section className="bg-gradient-to-br from-white via-purple-50 to-purple-100 p-6 md:p-8 rounded-2xl shadow-lg border border-purple-100">
      <div className="flex items-center gap-2 mb-6">
        <Plane className="h-6 w-6 text-purple-600" />
        <h3 className="text-2xl font-bold text-gray-800">Flight Summary</h3>
      </div>

      {/* Flights list */}
      <div className="flex flex-col gap-3">
        {flights.map((flight, index) => (
          <FlightRow key={index} date={flight.date} flightDetails={flight.details} />
        ))}
      </div>

      
      <div className="mt-6 border-t border-gray-200 pt-4">
        <p className="text-gray-600 text-sm leading-relaxed">
          ✈️ <span className="font-semibold">Note:</span> All flights include meals, seat selection (excluding XL), and 20kg/25kg checked baggage.
        </p>
      </div>
    </section>
  );
};

export default FlightSummary;
