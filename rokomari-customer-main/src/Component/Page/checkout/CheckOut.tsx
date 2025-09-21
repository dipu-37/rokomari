'use client';
import React, { useState } from 'react';
import ShippingAddress from './ShippingAddress';
import PaymentMethod from './PaymentMethod';
import CheckoutSummary from './CheckoutSummary';

// --- SVG Icons and Logos ---

const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-yellow-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

const GiftIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-yellow-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V6a2 2 0 10-2 2h2zm0 13l-4-4h8l-4 4zm0-13a2 2 0 00-2-2h-2a2 2 0 00-2 2v2h8V6a2 2 0 00-2-2h-2z"
    />
  </svg>
);


// --- Reusable Components ---



// --- Main CheckOut Component ---

const CheckOut: React.FC = () => {
  const [pickupLocation, setPickupLocation] = useState('home');
  const [selectedPayment, setSelectedPayment] = useState<string>('card');

  const handlePaymentChange = (id: string) => {
    setSelectedPayment(id);
  };

 
  
  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 ">
        {/* --- Left Column --- */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address Section */}
          <ShippingAddress
            pickupLocation={pickupLocation}
            setPickupLocation={setPickupLocation}
          />

          {/* Info Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 rounded-lg overflow-hidden border border-gray-200">
            <div className="bg-white p-4 flex items-center space-x-3">
              <CalendarIcon />
              <span className="font-medium text-sm">7 Days Happy Return</span>
            </div>
            <div className="bg-white p-4 flex items-center space-x-3">
              <GiftIcon />
              <span className="font-medium text-sm">
                Purchase and Earn Point
              </span>
            </div>
          </div>

          {/* Payment Method Section */}
          <PaymentMethod
            selectedPayment={selectedPayment}
            handlePaymentChange={handlePaymentChange}
          />
        </div>

        {/* --- Right Column --- */}
        {/* --- Right Column --- */}
        <div className="lg:col-span-1">
          <div className="space-y-6 sticky top-4">
            <CheckoutSummary />

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold mb-3">
                Apply Voucher or Promo Code
              </h3>
              <div className="flex relative">
                <input
                  type="text"
                  placeholder="Enter your code here"
                  className="flex-grow w-11 border border-r-0 border-gray-300 rounded-l p-2 focus:outline-none focus:border-cyan-500 text-sm"
                />
                <button className="absolute right-0 h-full p-2 bg-cyan-500 text-white px-6 rounded-r hover:bg-cyan-600 transition-colors text-sm font-semibold">
                  Apply
                </button>
              </div>
            </div>

            <div className="bg-green-100 border border-green-200 text-green-700 text-center text-sm font-semibold p-3 rounded-lg">
              You are saving 64 TK
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
