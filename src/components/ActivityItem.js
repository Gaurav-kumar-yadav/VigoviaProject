
import React from 'react';

const ActivityItem = ({ time, description }) => {
  return (
    <li className="mb-2 last:mb-0 flex items-start">
      <span className="text-gray-600 font-semibold w-24 flex-shrink-0">{time}:</span>
      <span className="text-gray-700 flex-grow">{description}</span>
    </li>
  );
};

export default ActivityItem;