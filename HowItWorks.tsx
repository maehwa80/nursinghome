
import React from 'react';
import { CalendarIcon, UserIcon, CheckIcon } from './icons/StepIcons';


const HowItWorks: React.FC = () => {
    const steps = [
        {
            icon: <CalendarIcon className="h-10 w-10 text-white" />,
            title: '1. Book a Service',
            description: 'Choose the service you need and select a convenient date and time through our simple online form.',
        },
        {
            icon: <UserIcon className="h-10 w-10 text-white" />,
            title: '2. Get a Qualified Nurse',
            description: 'We match you with a certified and compassionate nurse who fits your specific healthcare requirements.',
        },
        {
            icon: <CheckIcon className="h-10 w-10 text-white" />,
            title: '3. Receive Care at Home',
            description: 'Our nurse arrives at your home to provide professional and personalized care, ensuring your comfort.',
        },
    ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">How It Works</h2>
          <p className="text-lg text-gray-600 mt-2">A simple and transparent process.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {steps.map((step, index) => (
                <div key={index} className="p-6">
                    <div className="flex items-center justify-center h-24 w-24 rounded-full bg-cyan-600 mx-auto mb-6 shadow-lg">
                        {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
