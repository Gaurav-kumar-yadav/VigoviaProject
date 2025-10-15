
import React from 'react';

const HotelBookings = ({ bookings }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Hotel Bookings</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border-collapse">
          <thead>
            <tr className="bg-purple-700 text-white">
              <th className="py-3 px-4 text-left text-sm font-semibold rounded-tl-lg">City</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Check In</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Check Out</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Nights</th>
              <th className="py-3 px-4 text-left text-sm font-semibold rounded-tr-lg">Hotel Name</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={index} className={`${index % 2 === 0 ? 'bg-purple-50' : 'bg-white'} border-b border-gray-200`}>
                <td className="py-3 px-4 text-gray-800 text-sm">{booking.city}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{booking.checkIn}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{booking.checkOut}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{booking.nights}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{booking.hotelName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="text-gray-600 text-xs mt-4 list-decimal pl-4 space-y-1">
        <li>All Hotels Are Tentative And Can Be Replaced With Similar.</li>
        <li>Breakfast Included For All Hotel Stays.</li>
        <li>All Hotels Will Be 4* And Above Category</li>
        <li>A maximum occupancy of 2 people/room is allowed in most hotels.</li>
      </ul>
    </section>
  );
};

export default HotelBookings;