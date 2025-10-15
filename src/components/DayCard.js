
import React from 'react';
import ActivityItem from './ActivityItem';

const DayCard = ({ dayNumber, date, title, activities, imageUrl }) => {
  const dayBarColor = 'bg-[#3A2B6F]';

  const renderActivityIcons = (description) => {
    if (description.includes("Super Tree Grove")) {
      return (
        <span className="inline-flex items-center ml-2">
        
        </span>
      );
    }
    return null;
  };

  return (
    <div className="relative flex bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
      
    <div className={`flex-shrink-0 w-24 h-auto ${dayBarColor} text-white rounded-l-lg flex items-center justify-center`}>
  <p className="text-xl font-bold rotate-[-90deg] whitespace-nowrap origin-center">
    Day {dayNumber}
  </p>
</div>



      
      <div className="flex-shrink-0 w-64 p-4 flex flex-col items-center justify-center text-center">
        {imageUrl && (
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-2">
            <img src={imageUrl} alt={`Day ${dayNumber} activity`} className="w-full h-full object-cover" />
          </div>
        )}
        <p className="text-gray-800 font-semibold text-lg mb-1">{date}</p>
        <p className="text-gray-600 text-sm px-2">{title}</p>
      </div>

      
      <div className="flex-grow p-6 relative">
        <ol className="list-none p-0 m-0">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start mb-4 last:mb-0">
             
              <div className="flex flex-col items-center mr-4">
                <div className="w-4 h-4 bg-white border-2 border-purple-600 rounded-full flex-shrink-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                </div>

                
                {index < activities.length - 1 && (
                  <div className="w-0.5 bg-purple-600 h-full -my-1"></div>
                )}

               
                {index === activities.length - 1 && (
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-1"></div>
                )}
              </div>

              
              <div className="flex flex-col flex-grow">
                <p className="text-gray-600 font-bold text-sm mb-1">{activity.time}</p>
                <div className="flex items-center text-gray-700 text-sm">
                  <span>{activity.description}</span>
                  {renderActivityIcons(activity.description)}
                </div>
              </div>
            </div>
          ))}
        </ol>
      </div>

      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-200"></div>
    </div>
  );
};

export default DayCard;
