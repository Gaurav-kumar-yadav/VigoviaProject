// src/components/PDFPreview.js
import React, { forwardRef } from 'react';
import Header from './Header';
import ItinerarySummary from './ItinerarySummary';
import DayCard from './DayCard';
import FlightSummary from './FlightSummary';
import HotelBookings from './HotelBookings';
import ImportantNotes from './ImportantNotes';
import ScopeOfService from './ScopeOfService'; // Corrected import
import InclusionSummary from './InclusionSummary';
import ActivityTable from './ActivityTable';
import Footer from './Footer';

// Use forwardRef to allow App.js to pass a ref to this component
const PDFPreview = forwardRef(({ data }, ref) => {
  // Destructure data for easier access
  const {
    travelerName,
    itineraryType,
    duration,
    departureFrom,
    departureDate,
    arrivalDate,
    destination,
    noOfTravellers,
    days,
    flights,
    hotelBookings,
    importantNotes,
    scopeOfService,
    inclusionSummary,
    activityTable,
  } = data;

  return (
    
    <div ref={ref} className="bg-gray-100 min-h-screen p-4 md:p-8 font-sans antialiased">
      
      <style>
        {`
          
            print-color-adjust: exact !important;
          }
        `}
      </style>
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <Header
          travelerName={travelerName}
          itineraryType={itineraryType}
          duration={duration}
        />
        <div className="p-4 md:p-6 lg:p-8">
          <ItinerarySummary
            departureFrom={departureFrom}
            departureDate={new Date(departureDate).toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}
            arrivalDate={new Date(arrivalDate).toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}
            destination={destination}
            noOfTravellers={noOfTravellers}
          />

          {days.map((day, index) => (
            <DayCard
              key={index}
              dayNumber={day.dayNumber}
              date={day.date} 
              title={day.title}
              activities={day.activities}
               imageUrl={day.imageUrl}
              
              dayColorClass={
                index % 3 === 0
                  ? 'bg-purple-700'
                  : index % 3 === 1
                  ? 'bg-blue-600'
                  : 'bg-green-600'
              }
            />
          ))}

          <FlightSummary flights={flights.map(f => ({
            ...f,
            date: new Date(f.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: '2-digit' }).replace(/\//g, '\''),
          }))} />

          <HotelBookings
            bookings={hotelBookings.map(h => ({
              ...h,
              checkIn: new Date(h.checkIn).toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' }),
              checkOut: new Date(h.checkOut).toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' }),
            }))}
          />

          <ImportantNotes notes={importantNotes} />

          <ScopeOfService services={scopeOfService} />

          <InclusionSummary inclusions={inclusionSummary} />

          <ActivityTable activities={activityTable} />
        </div>
        <Footer />
      </div>
    </div>
  );
});

export default PDFPreview;