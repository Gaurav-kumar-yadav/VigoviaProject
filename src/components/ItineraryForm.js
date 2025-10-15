
import React, { useState } from 'react';

const ItineraryForm = ({ onGenerate }) => {
  
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

 
  const calculateDuration = (departure, arrival) => {
    if (!departure || !arrival) return 'X Days Y Nights';
    const dep = new Date(departure);
    const arr = new Date(arrival);
    if (isNaN(dep) || isNaN(arr)) return 'X Days Y Nights';

    const diffTime = Math.abs(arr.getTime() - dep.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; 
    const diffNights = diffDays > 0 ? diffDays - 1 : 0;
    return `${diffDays} Days ${diffNights} Nights`;
  };

  const [formData, setFormData] = useState({
    
    travelerName: 'Rahul',
    itineraryType: 'Singapore',
    duration: '4 Days 3 Nights', 

    
    departureFrom: 'Mumbai',
    departureDate: '2025-10-31', 
    arrivalDate: '2025-11-03', 
    destination: 'Singapore',
    noOfTravellers: 4,

    days: [
      {

        dayNumber: 1,
        imageUrl:'/Ellipse 1847.png',
        
        title: 'Arrival in Singapore & City Exploration',
        activities: [
          { time: 'Morning', description: 'Arrive In Singapore. Transfer From Airport To Hotel.' },
          { time: 'Afternoon', description: 'Check Into Your Hotel.' },
          { time: 'Afternoon', description: 'Visit Marina Bay Sands Sky Park (2-3 Hours).' },
          { time: 'Optional', description: 'Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.' },
          { time: 'Evening', description: 'Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)' },
        ],
      },
      {
        dayNumber: 2,
        
        imageUrl:'/Ellipse 1847 (1).png',
        title: 'Singapore City Excursion',
        activities: [
          { time: 'Morning', description: 'Breakfast at hotel.' },
          { time: 'Afternoon', description: 'Visit Universal Studios Singapore (Optional).' },
          { time: 'Evening', description: 'Dinner at a local restaurant.' },
        ],
      },
      {
        dayNumber: 3,
       
        imageUrl:'/Ellipse 1847 (2).png',
        title: 'Sentosa Island Adventure',
        activities: [
          { time: 'Morning', description: 'Breakfast, head to Sentosa Island.' },
          { time: 'Afternoon', description: 'Enjoy S.E.A. Aquarium or Adventure Cove Waterpark.' },
          { time: 'Evening', description: 'Catch the Wings of Time show.' },
        ],
      },
      {
        dayNumber: 4,
       
        imageUrl:'/Ellipse 1847 (3).png',
        title: 'Departure from Singapore',
        activities: [
          { time: 'Morning', description: 'Breakfast and leisure time/last-minute shopping.' },
          { time: 'Afternoon', description: 'Check out from hotel, transfer to airport.' },
          { time: 'Evening', description: 'Depart from Singapore.' },
        ],
      },
    ],

    
    flights: [
      { date: '2025-10-31', details: 'Fly Air India (AX-123) From Mumbai (BOM) To Singapore (SIN).' },
      { date: '2025-11-03', details: 'Fly Air India (AX-124) From Singapore (SIN) To Mumbai (BOM).' },
      
    ],

    
    hotelBookings: [
      { city: 'Singapore', checkIn: '2025-10-31', checkOut: '2025-11-03', nights: 3, hotelName: 'Vigovia Grand Singapore' },
    ],

    
    importantNotes: [
      { point: 'Airlines Standard Policy', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' },
      { point: 'Flight/Hotel Cancellation', details: 'Cancellation terms apply as per airline/hotel policy. Please consult detailed terms.' },
      { point: 'Trip Insurance', details: 'Highly recommended for unforeseen circumstances; not included by default.' },
      { point: 'Hotel Check-in & Check Out', details: 'Standard check-in: 15:00, check-out: 11:00. Early check-in/late check-out subject to availability and charges.' },
      { point: 'Visa Rejection', details: 'In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable Component Cannot Be Reimbursed At Any Cost.' },
    ],

    
    scopeOfService: [
      { name: 'Flight Tickets And Hotel Vouchers', details: 'Delivered 3 Days Post Full Payment' },
      { name: 'Web Check-In', details: 'Boarding Pass Delivery Via Email/WhatsApp' },
      { name: 'Support', details: 'Chat Support – Response Time: 4 Hours' },
      { name: 'Cancellation Support', details: 'Provided' },
      { name: 'Trip Support', details: 'Response Time: 5 Minutes' },
    ],

    inclusionSummary: [
      { category: 'Flight', count: '2', details: 'All Flights Mentioned (Return)', status: 'Confirmed' },
      { category: 'Accommodation', count: '1', details: '3 Nights Hotel Stay', status: 'Confirmed' },
      { category: 'Transfers', count: '2', details: 'Airport-Hotel-Airport (SIC)', status: 'Awaiting Confirmation' },
      { category: 'Activities', count: 'Variable', details: 'As per itinerary (entrance tickets excluded unless specified)', status: 'Optional' },
      { category: 'Tourist Tax', count: 'Included', details: 'As applicable in Singapore', status: 'Included' },
    ],

    
    activityTable: [
      { city: 'Singapore', activity: 'Marina Bay Sands Sky Park', type: 'Sightseeing', timeRequired: '2-3 Hours' },
      { city: 'Singapore', activity: 'Gardens By The Bay', type: 'Nature/Sightseeing', timeRequired: '3-4 Hours' },
      { city: 'Singapore', activity: 'Universal Studios Singapore', type: 'Theme Park', timeRequired: 'Full Day' },
      { city: 'Singapore', activity: 'Sentosa Island (S.E.A. Aquarium)', type: 'Leisure', timeRequired: 'Half Day' },
      { city: 'Singapore', activity: 'Wings of Time Show', type: 'Entertainment', timeRequired: '1 Hour' },
    ],
  });

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    
    if (name === 'departureDate' || name === 'arrivalDate') {
      const newFormData = { ...formData, [name]: value };
      const newDuration = calculateDuration(newFormData.departureDate, newFormData.arrivalDate);
      setFormData({
        ...newFormData,
        duration: newDuration,
      });
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: type === 'number' ? parseInt(value) : value,
      }));
    }
  };

  const handleDayChange = (index, field, value) => {
    const updatedDays = [...formData.days];
    updatedDays[index][field] = value;
    setFormData((prevData) => ({ ...prevData, days: updatedDays }));
  };

  const handleDayActivityChange = (dayIndex, activityIndex, field, value) => {
    const updatedDays = [...formData.days];
    updatedDays[dayIndex].activities[activityIndex][field] = value;
    setFormData((prevData) => ({
      ...prevData,
      days: updatedDays,
    }));
  };

  const addDay = () => {
    const newDayNumber = formData.days.length + 1;
    const lastDayDate = formData.days.length > 0
      ? new Date(formData.departureDate)
      : new Date(); 
    lastDayDate.setDate(lastDayDate.getDate() + formData.days.length); 
    const newDayDate = `${lastDayDate.getDate()} ${lastDayDate.toLocaleString('en-US', { month: 'long' })} ${lastDayDate.getFullYear()}`;


    setFormData((prevData) => ({
      ...prevData,
      days: [
        ...prevData.days,
        {
          dayNumber: newDayNumber,
          date: newDayDate, 
          title: `New Day ${newDayNumber} Activity`,
          activities: [
            { time: 'Morning', description: 'New activity for morning.' },
            { time: 'Afternoon', description: 'New activity for afternoon.' },
            { time: 'Evening', description: 'New activity for evening.' },
          ],
        },
      ],
    }));
  };

  const removeDay = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      days: prevData.days.filter((_, i) => i !== index),
    }));
  };

  const addActivityToDay = (dayIndex) => {
    const updatedDays = [...formData.days];
    updatedDays[dayIndex].activities.push({ time: '', description: '' });
    setFormData((prevData) => ({ ...prevData, days: updatedDays }));
  };

  const removeActivityFromDay = (dayIndex, activityIndex) => {
    const updatedDays = [...formData.days];
    updatedDays[dayIndex].activities = updatedDays[dayIndex].activities.filter(
      (_, i) => i !== activityIndex
    );
    setFormData((prevData) => ({ ...prevData, days: updatedDays }));
  };

  const handleFlightChange = (index, field, value) => {
    const updatedFlights = [...formData.flights];
    updatedFlights[index][field] = value;
    setFormData((prevData) => ({ ...prevData, flights: updatedFlights }));
  };

  const addFlight = () => {
    setFormData((prevData) => ({
      ...prevData,
      flights: [...prevData.flights, { date: '', details: '' }],
    }));
  };

  const removeFlight = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      flights: prevData.flights.filter((_, i) => i !== index),
    }));
  };

  const handleHotelChange = (index, field, value) => {
    const updatedHotels = [...formData.hotelBookings];
    updatedHotels[index][field] = value;
    setFormData((prevData) => ({ ...prevData, hotelBookings: updatedHotels }));
  };

  const addHotel = () => {
    setFormData((prevData) => ({
      ...prevData,
      hotelBookings: [...prevData.hotelBookings, { city: '', checkIn: '', checkOut: '', nights: '', hotelName: '' }],
    }));
  };

  const removeHotel = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      hotelBookings: prevData.hotelBookings.filter((_, i) => i !== index),
    }));
  };

  const handleNoteChange = (index, field, value) => {
    const updatedNotes = [...formData.importantNotes];
    updatedNotes[index][field] = value;
    setFormData((prevData) => ({ ...prevData, importantNotes: updatedNotes }));
  };

  const addNote = () => {
    setFormData((prevData) => ({
      ...prevData,
      importantNotes: [...prevData.importantNotes, { point: '', details: '' }],
    }));
  };

  const removeNote = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      importantNotes: prevData.importantNotes.filter((_, i) => i !== index),
    }));
  };

  const handleServiceChange = (index, field, value) => {
    const updatedServices = [...formData.scopeOfService];
    updatedServices[index][field] = value;
    setFormData((prevData) => ({ ...prevData, scopeOfService: updatedServices }));
  };

  const addService = () => {
    setFormData((prevData) => ({
      ...prevData,
      scopeOfService: [...prevData.scopeOfService, { name: '', details: '' }],
    }));
  };

  const removeService = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      scopeOfService: prevData.scopeOfService.filter((_, i) => i !== index),
    }));
  };

  const handleInclusionChange = (index, field, value) => {
    const updatedInclusions = [...formData.inclusionSummary];
    updatedInclusions[index][field] = value;
    setFormData((prevData) => ({ ...prevData, inclusionSummary: updatedInclusions }));
  };

  const addInclusion = () => {
    setFormData((prevData) => ({
      ...prevData,
      inclusionSummary: [...prevData.inclusionSummary, { category: '', count: '', details: '', status: '' }],
    }));
  };

  const removeInclusion = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      inclusionSummary: prevData.inclusionSummary.filter((_, i) => i !== index),
    }));
  };

  const handleActivityTableChange = (index, field, value) => {
    const updatedActivities = [...formData.activityTable];
    updatedActivities[index][field] = value;
    setFormData((prevData) => ({ ...prevData, activityTable: updatedActivities }));
  };

  const addActivityTableEntry = () => {
    setFormData((prevData) => ({
      ...prevData,
      activityTable: [...prevData.activityTable, { city: '', activity: '', type: '', timeRequired: '' }],
    }));
  };

  const removeActivityTableEntry = (index) => {
    setFormData((prevData) => ({
      ...prevData,
      activityTable: prevData.activityTable.filter((_, i) => i !== index),
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();

  
    const updatedDaysWithDates = formData.days.map((day, index) => {
      const departure = new Date(formData.departureDate);
      if (isNaN(departure)) return day; 

      const currentDayDate = new Date(departure);
      currentDayDate.setDate(departure.getDate() + index); 
      const formattedDate = `${currentDayDate.getDate()} ${currentDayDate.toLocaleString('en-US', { month: 'long' })}`;
      return { ...day, date: formattedDate };
    });

    onGenerate({ ...formData, days: updatedDaysWithDates }); 
  };

  const renderInputField = (label, name, value, type = 'text', onChange) => (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
        {label}:
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        required
      />
    </div>
  );

  return (
    <div className="bg-white p-8 rounded-lg shadow-md mb-8">
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold text-purple-700 mb-6 border-b pb-2">Itinerary Details</h2>

        
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-6">Header Information</h3>
        {renderInputField('Traveler Name', 'travelerName', formData.travelerName, 'text', handleInputChange)}
        {renderInputField('Itinerary Type', 'itineraryType', formData.itineraryType, 'text', handleInputChange)}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Duration:</label>
          <p className="text-gray-800 p-2 border rounded bg-gray-50">{formData.duration}</p>
          <p className="text-xs text-gray-500 mt-1">Calculated based on departure and arrival dates.</p>
        </div>

        
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Trip Summary</h3>
        {renderInputField('Departure From', 'departureFrom', formData.departureFrom, 'text', handleInputChange)}
        {renderInputField('Departure Date', 'departureDate', formData.departureDate, 'date', handleInputChange)}
        {renderInputField('Arrival Date', 'arrivalDate', formData.arrivalDate, 'date', handleInputChange)}
        {renderInputField('Destination', 'destination', formData.destination, 'text', handleInputChange)}
        {renderInputField('Number of Travellers', 'noOfTravellers', formData.noOfTravellers, 'number', handleInputChange)}

        
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Daily Itinerary</h3>
        {formData.days.map((day, dayIndex) => (
          <div key={dayIndex} className="bg-gray-50 p-4 rounded-md mb-6 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-bold text-purple-600">Day {day.dayNumber}</h4>
              <button
                type="button"
                onClick={() => removeDay(dayIndex)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
              >
                Remove Day
              </button>
            </div>
            {renderInputField(`Day ${day.dayNumber} Title`, `day${dayIndex}Title`, day.title, 'text', (e) => handleDayChange(dayIndex, 'title', e.target.value))}
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Date (Auto-calculated):</label>
              <p className="text-gray-800 p-2 border rounded bg-gray-100">{formatDateForDisplay(new Date(new Date(formData.departureDate).setDate(new Date(formData.departureDate).getDate() + dayIndex)))}</p>
            </div>


            <h5 className="text-md font-semibold text-gray-700 mb-2 mt-4">Activities:</h5>
            {day.activities.map((activity, activityIndex) => (
              <div key={activityIndex} className="ml-4 p-2 border-l-2 border-blue-300 mb-3 relative">
                <button
                  type="button"
                  onClick={() => removeActivityFromDay(dayIndex, activityIndex)}
                  className="absolute -top-2 -right-2 bg-red-400 hover:bg-red-600 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs"
                >
                  ✖
                </button>
                {renderInputField(`Time`, `day${dayIndex}activity${activityIndex}time`, activity.time, 'text', (e) => handleDayActivityChange(dayIndex, activityIndex, 'time', e.target.value))}
                <div className="mb-2">
                  <label className="block text-gray-700 text-sm font-bold mb-1">Description:</label>
                  <textarea
                    rows="2"
                    value={activity.description}
                    onChange={(e) => handleDayActivityChange(dayIndex, activityIndex, 'description', e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    required
                  ></textarea>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addActivityToDay(dayIndex)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded text-sm mt-2"
            >
              + Add Activity
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addDay}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add New Day
        </button>


        {/* Flight Summary */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Flight Details</h3>
        {formData.flights.map((flight, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => removeFlight(index)}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
            >
              Remove Flight
            </button>
            {renderInputField('Flight Date', `flight${index}date`, flight.date, 'date', (e) => handleFlightChange(index, 'date', e.target.value))}
            <div className="mb-2">
              <label className="block text-gray-700 text-sm font-bold mb-1">Details:</label>
              <textarea
                rows="2"
                value={flight.details}
                onChange={(e) => handleFlightChange(index, 'details', e.target.value)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              ></textarea>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addFlight}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add Flight
        </button>

        {/* Hotel Bookings */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Hotel Bookings</h3>
        {formData.hotelBookings.map((hotel, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => removeHotel(index)}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
            >
              Remove Hotel
            </button>
            {renderInputField('City', `hotel${index}city`, hotel.city, 'text', (e) => handleHotelChange(index, 'city', e.target.value))}
            {renderInputField('Check In', `hotel${index}checkIn`, hotel.checkIn, 'date', (e) => handleHotelChange(index, 'checkIn', e.target.value))}
            {renderInputField('Check Out', `hotel${index}checkOut`, hotel.checkOut, 'date', (e) => handleHotelChange(index, 'checkOut', e.target.value))}
            {renderInputField('Nights', `hotel${index}nights`, hotel.nights, 'number', (e) => handleHotelChange(index, 'nights', e.target.value))}
            {renderInputField('Hotel Name', `hotel${index}hotelName`, hotel.hotelName, 'text', (e) => handleHotelChange(index, 'hotelName', e.target.value))}
          </div>
        ))}
        <button
          type="button"
          onClick={addHotel}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add Hotel
        </button>


        {/* Important Notes */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Important Notes</h3>
        {formData.importantNotes.map((note, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => removeNote(index)}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
            >
              Remove Note
            </button>
            {renderInputField('Point', `note${index}point`, note.point, 'text', (e) => handleNoteChange(index, 'point', e.target.value))}
            <div className="mb-2">
              <label className="block text-gray-700 text-sm font-bold mb-1">Details:</label>
              <textarea
                rows="2"
                value={note.details}
                onChange={(e) => handleNoteChange(index, 'details', e.target.value)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              ></textarea>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addNote}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add Note
        </button>

        {/* Scope Of Service */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Scope Of Service</h3>
        {formData.scopeOfService.map((service, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => removeService(index)}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
            >
              Remove Service
            </button>
            {renderInputField('Service Name', `service${index}name`, service.name, 'text', (e) => handleServiceChange(index, 'name', e.target.value))}
            <div className="mb-2">
              <label className="block text-gray-700 text-sm font-bold mb-1">Details:</label>
              <textarea
                rows="2"
                value={service.details}
                onChange={(e) => handleServiceChange(index, 'details', e.target.value)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              ></textarea>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addService}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add Service
        </button>


        {/* Inclusion Summary */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Inclusion Summary</h3>
        {formData.inclusionSummary.map((inclusion, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => removeInclusion(index)}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
            >
              Remove Inclusion
            </button>
            {renderInputField('Category', `inclusion${index}category`, inclusion.category, 'text', (e) => handleInclusionChange(index, 'category', e.target.value))}
            {renderInputField('Count', `inclusion${index}count`, inclusion.count, 'text', (e) => handleInclusionChange(index, 'count', e.target.value))}
            {renderInputField('Details', `inclusion${index}details`, inclusion.details, 'text', (e) => handleInclusionChange(index, 'details', e.target.value))}
            {renderInputField('Status', `inclusion${index}status`, inclusion.status, 'text', (e) => handleInclusionChange(index, 'status', e.target.value))}
          </div>
        ))}
        <button
          type="button"
          onClick={addInclusion}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add Inclusion
        </button>

        {/* Activity Table */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 mt-8 border-t pt-6">Activity Table</h3>
        {formData.activityTable.map((activity, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200 relative">
            <button
              type="button"
              onClick={() => removeActivityTableEntry(index)}
              className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-full text-sm"
            >
              Remove Activity
            </button>
            {renderInputField('City', `activityTable${index}city`, activity.city, 'text', (e) => handleActivityTableChange(index, 'city', e.target.value))}
            {renderInputField('Activity', `activityTable${index}activity`, activity.activity, 'text', (e) => handleActivityTableChange(index, 'activity', e.target.value))}
            {renderInputField('Type', `activityTable${index}type`, activity.type, 'text', (e) => handleActivityTableChange(index, 'type', e.target.value))}
            {renderInputField('Time Required', `activityTable${index}timeRequired`, activity.timeRequired, 'text', (e) => handleActivityTableChange(index, 'timeRequired', e.target.value))}
          </div>
        ))}
        <button
          type="button"
          onClick={addActivityTableEntry}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          + Add Activity to Table
        </button>


        <div className="mt-10 text-center">
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300 ease-in-out"
          >
            Generate Itinerary Preview
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItineraryForm;