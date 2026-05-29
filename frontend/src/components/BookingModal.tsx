import { useState } from 'react';
import { Tour } from '../types';

interface BookingModalProps {
  tour: Tour;
  onClose: () => void;
  onConfirm: (details: {
    startDate: string;
    endDate: string;
    adults: number;
    children: number;
    totalAmount: number;
  }) => void;
}

export default function BookingModal({ tour, onClose, onConfirm }: BookingModalProps) {
  // Hardcoded defaults mapping to the design values: 24/11/2024 to 25/11/2024
  const [startDate, setStartDate] = useState('2024-11-24');
  const [endDate, setEndDate] = useState('2024-11-25');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const ADULT_PRICE = tour.price; // Dynamic price from tour object
  const CHILD_PRICE = tour.price * 0.529; // Derived from mockups: 45 is ~53% of 85. Or we can just use $45. Let's make it $45 for custom consistency!
  const childPriceToUse = 45;

  const adultTotal = adults * ADULT_PRICE;
  const childTotal = children * childPriceToUse;
  const grandTotal = adultTotal + childTotal;

  const handleUpdateCount = (type: 'adult' | 'child', change: number) => {
    if (type === 'adult') {
      const val = adults + change;
      if (val >= 1) setAdults(val);
    } else {
      const val = children + change;
      if (val >= 0) setChildren(val);
    }
  };

  const handleConfirm = () => {
    setIsSuccess(true);
    setTimeout(() => {
      onConfirm({
        startDate,
        endDate,
        adults,
        children,
        totalAmount: grandTotal,
      });
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      {/* Modal Container */}
      <div className="bg-white w-full max-w-[640px] rounded-2xl shadow-2xl overflow-hidden relative transform transition-all duration-300 scale-100 opacity-100">
        
        {/* Close Button */}
        <button 
          className="absolute right-6 top-6 z-10 p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
          onClick={onClose}
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        {isSuccess ? (
          <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mb-6 animate-bounce">
              <span className="material-symbols-outlined text-4xl text-secondary">check</span>
            </div>
            <h3 className="text-2xl font-bold text-dark font-display mb-2">Booking Confirmed!</h3>
            <p className="text-gray-600 max-w-sm">
              Your curated journey to <span className="font-semibold text-dark">{tour.name}</span> is successfully reserved.
            </p>
            <p className="text-sm text-gray-400 mt-4">We've sent the itinerary and details to your registered inbox.</p>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row min-h-[500px]">
            {/* Left Side: Image & Title (Desktop Only) */}
            <div className="hidden md:block w-5/12 bg-gray-50 border-r border-gray-100 relative">
              <img 
                className="w-full h-48 object-cover" 
                alt={tour.name}
                src={tour.image}
              />
              <div className="p-6 space-y-4">
                <h2 className="text-xl font-bold text-dark font-display leading-tight">{tour.name}</h2>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  <span className="font-medium">{tour.destination}, Cambodia</span>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="font-body-md text-sm text-gray-500 italic">
                    "A curated journey through the heart of the Kingdom of Wonder."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Booking Form */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="md:hidden mb-4">
                  <h2 className="text-xl font-bold text-dark font-display leading-tight">{tour.name}</h2>
                  <p className="text-xs text-gray-500">{tour.destination}, Cambodia</p>
                </div>

                <div className="space-y-6">
                  {/* Date Pickers */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Start Date</label>
                      <input 
                        className="w-full h-11 px-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none text-sm font-sans"
                        type="date" 
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">End Date</label>
                      <input 
                        className="w-full h-11 px-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none text-sm font-sans"
                        type="date" 
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Traveler Selection */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Travelers</label>
                    
                    {/* Adult Row */}
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div>
                        <span className="block font-medium text-dark text-sm">Adults</span>
                        <span className="text-xs text-gray-500">${ADULT_PRICE.toFixed(2)} / person</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                          onClick={() => handleUpdateCount('adult', -1)}
                          type="button"
                          disabled={adults <= 1}
                        >
                          <span className="material-symbols-outlined text-[16px]">remove</span>
                        </button>
                        <span className="font-semibold text-dark text-sm w-4 text-center">{adults}</span>
                        <button 
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                          onClick={() => handleUpdateCount('adult', 1)}
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[16px]">add</span>
                        </button>
                      </div>
                    </div>

                    {/* Child Row */}
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div>
                        <span className="block font-medium text-dark text-sm">Children</span>
                        <span className="text-xs text-gray-500">${childPriceToUse.toFixed(2)} / child</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                          onClick={() => handleUpdateCount('child', -1)}
                          type="button"
                          disabled={children <= 0}
                        >
                          <span className="material-symbols-outlined text-[16px]">remove</span>
                        </button>
                        <span className="font-semibold text-dark text-sm w-4 text-center">{children}</span>
                        <button 
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                          onClick={() => handleUpdateCount('child', 1)}
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[16px]">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Summary & CTA */}
              <div className="mt-6 space-y-4">
                <div className="bg-gray-50 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs text-gray-650">
                    <span>${ADULT_PRICE.toFixed(2)} x {adults} adult{adults > 1 ? 's' : ''}</span>
                    <span className="font-medium text-dark">${adultTotal.toFixed(2)}</span>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between items-center text-xs text-gray-650">
                      <span>${childPriceToUse.toFixed(2)} x {children} child{children > 1 ? 'ren' : ''}</span>
                      <span className="font-medium text-dark">${childTotal.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
                    <span className="font-semibold text-dark text-sm">Total Amount</span>
                    <span className="font-bold text-lg text-primary-container">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  className="w-full bg-primary-container/95 text-white font-semibold py-3.5 rounded-lg hover:bg-primary-container transition-all active:scale-[0.98] shadow-md hover:shadow-lg text-sm"
                  onClick={handleConfirm}
                  type="button"
                >
                  Confirm Booking
                </button>
                <p className="text-center text-[10px] text-gray-400">
                  No payment charged yet. Free cancellation up to 24h before start.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
