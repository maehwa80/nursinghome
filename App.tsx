
import React, { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import CarePlanner from './components/CarePlanner';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import PaymentModal from './components/PaymentModal';
import type { Service, BookingDetails } from './types';
import { SERVICES } from './constants';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const bookingFormRef = useRef<HTMLDivElement>(null);

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleHeroBooking = () => {
    setSelectedService(null);
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookingSubmit = (details: BookingDetails) => {
    const service = SERVICES.find(s => s.name === details.service);
    if(service) {
      setBookingDetails({ ...details, price: service.price });
      setIsPaymentModalOpen(true);
      setBookingConfirmed(false);
    }
  };

  const handlePaymentSuccess = () => {
    setIsPaymentModalOpen(false);
    setBookingConfirmed(true);
    // Here you would typically clear the form or redirect,
    // but we'll show a confirmation message instead.
    setTimeout(() => {
        setBookingConfirmed(false);
        setBookingDetails(null);
        setSelectedService(null);
    }, 5000);
  };

  const handleCloseModal = () => {
    setIsPaymentModalOpen(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <Header />
      <main>
        <Hero onBookNowClick={handleHeroBooking} />
        <Services onSelectService={handleSelectService} />
        <HowItWorks />
        <CarePlanner />
        <div ref={bookingFormRef} className="pt-20">
            <BookingForm 
              selectedService={selectedService} 
              onSubmit={handleBookingSubmit}
              bookingConfirmed={bookingConfirmed}
            />
        </div>
      </main>
      <Footer />
      {isPaymentModalOpen && bookingDetails && (
        <PaymentModal
          bookingDetails={bookingDetails}
          onClose={handleCloseModal}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

export default App;
