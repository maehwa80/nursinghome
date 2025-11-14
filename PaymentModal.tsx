
import React, { useState } from 'react';
import type { BookingDetails } from '../types';

interface PaymentModalProps {
  bookingDetails: BookingDetails;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ bookingDetails, onClose, onPaymentSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md mx-auto overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold text-gray-800">Confirm & Pay</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-4 bg-gray-50 p-4 rounded-lg border">
            <h3 className="font-semibold text-gray-700">Booking Summary</h3>
            <div className="mt-2 text-sm text-gray-600 space-y-1">
              <p><span className="font-medium">Service:</span> {bookingDetails.service}</p>
              <p><span className="font-medium">Date:</span> {bookingDetails.date} at {bookingDetails.time}</p>
              <p className="text-lg font-bold text-gray-800 mt-2">Total: <span className="text-cyan-600">${bookingDetails.price}</span></p>
            </div>
          </div>

          <form onSubmit={handlePayment} className="mt-6 space-y-4">
            <div>
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">Card Number</label>
                <input type="text" id="cardNumber" placeholder="0000 0000 0000 0000" required className="mt-1 w-full px-3 py-2 border rounded-md"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date</label>
                    <input type="text" id="expiryDate" placeholder="MM/YY" required className="mt-1 w-full px-3 py-2 border rounded-md"/>
                </div>
                <div>
                    <label htmlFor="cvc" className="block text-sm font-medium text-gray-700">CVC</label>
                    <input type="text" id="cvc" placeholder="123" required className="mt-1 w-full px-3 py-2 border rounded-md"/>
                </div>
            </div>
             <button type="submit" disabled={isProcessing} className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-md hover:bg-cyan-700 disabled:bg-gray-400 flex items-center justify-center transition-colors">
                {isProcessing ? (
                    <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                    </>
                ) : (
                    `Pay $${bookingDetails.price}`
                )}
             </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
