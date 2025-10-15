
import React from 'react';

const InclusionSummary = ({ inclusions }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Inclusion Summary</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border-collapse">
          <thead>
            <tr className="bg-purple-700 text-white">
              <th className="py-3 px-4 text-left text-sm font-semibold rounded-tl-lg">Category</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Count</th>
              <th className="py-3 px-4 text-left text-sm font-semibold">Details</th>
              <th className="py-3 px-4 text-left text-sm font-semibold rounded-tr-lg">Status / Comments</th>
            </tr>
          </thead>
          <tbody>
            {inclusions.map((item, index) => (
              <tr key={index} className={`${index % 2 === 0 ? 'bg-purple-50' : 'bg-white'} border-b border-gray-200`}>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.category}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.count}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.details}</td>
                <td className="py-3 px-4 text-gray-800 text-sm">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-gray-500 text-xs mt-4">
        Transfer Policy (Refundable Upon Claim)<br/>
        If Any Transfer is Delayed Beyond 15 Minutes, Customers May Book An App-Based Or Radio Taxi And Claim A Refund For That Specific Leg.
      </p>
    </section>
  );
};

export default InclusionSummary;