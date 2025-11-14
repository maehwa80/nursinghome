
import React from 'react';

interface HeroProps {
    onBookNowClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNowClick }) => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-4">
            Compassionate Nursing Care, Right at Your Home.
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Professional, reliable, and personalized healthcare services delivered to your doorstep. Your comfort and recovery are our priority.
          </p>
          <button 
            onClick={onBookNowClick}
            className="bg-cyan-600 text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-cyan-700 transition-transform transform hover:scale-105 shadow-lg">
            Schedule a Consultation
          </button>
        </div>
        <div className="md:w-1/2">
          <img 
            src="https://picsum.photos/seed/nursingCareHero/800/600" 
            alt="Nurse assisting an elderly patient at home" 
            className="rounded-lg shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
