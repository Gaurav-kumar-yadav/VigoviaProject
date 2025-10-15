
import React from 'react';

const ActivityTable = ({ activities }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Activity Table</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border-collapse">
          <thead>
            <tr className="bg-purple-700 text-white">
              <th className="py-3 px-4 text-left text-sm font-semibold rounded-tl-lg">City</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Activity</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Type</th>
              <th className="py-3 px-4 text-left text-sm font-semibold rounded-tr-lg">Time Required</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((item, index) => (
              <tr key={index} className={`${index % 2 === 0 ? 'bg-purple-50' : 'bg-white'} border-b border-gray-200`}>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.city}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.activity}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.type}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.timeRequired}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ActivityTable;