
import React from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../types';

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="text-lg text-gray-600 mt-2">Dedicated care tailored to your specific needs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.name} className="bg-white rounded-lg shadow-lg p-8 flex flex-col hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
              <div className="flex justify-between items-center mt-auto">
                 <span className="text-xl font-semibold text-cyan-700">${service.price} / Day</span>
                <button 
                  onClick={() => onSelectService(service)}
                  className="bg-cyan-100 text-cyan-800 font-semibold px-5 py-2 rounded-lg hover:bg-cyan-200 transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
