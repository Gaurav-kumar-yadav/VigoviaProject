
import React from 'react';

const ServiceRow = ({ service, details }) => (
  <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] items-start py-3 border-b border-gray-200 last:border-b-0">
    <div className="font-semibold text-gray-700 pr-4 mb-2 md:mb-0">
      {service}
    </div>
    <div className="text-gray-600">
      {details}
    </div>
  </div>
);

const ScopeOfService = ({ services }) => {
  return (
    <section className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Scope Of Service</h3>
      <div className="divide-y divide-gray-200">
        {services.map((service, index) => (
          <ServiceRow key={index} service={service.name} details={service.details} />
        ))}
      </div>
    </section>
  );
};

export default ScopeOfService;