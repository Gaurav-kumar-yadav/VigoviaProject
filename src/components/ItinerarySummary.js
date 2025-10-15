
import React from 'react';

const ItinerarySummary = ({
  departureFrom = 'Mumbai',
  departureDate = '31/10/2025',
  arrivalDate = '01/11/2025',
  destination = 'Singapore',
  noOfTravellers = 4,
}) => {
  const summaryItems = [
    { label: 'Departure From', value: departureFrom },
    { label: 'Departure Date', value: departureDate },
    { label: 'Arrival Date', value: arrivalDate },
    { label: 'Destination', value: destination },
    { label: 'No. Of Travellers', value: noOfTravellers },
  ];

  return (
    <section className="bg-white p-6 rounded-lg shadow-md mb-8">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
        {summaryItems.map((item, index) => (
          <div key={index} className="flex flex-col justify-center">
            <p className="text-gray-500 text-sm font-medium mb-1">{item.label}</p>
            <p className="text-gray-800 font-semibold text-base">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ItinerarySummary;