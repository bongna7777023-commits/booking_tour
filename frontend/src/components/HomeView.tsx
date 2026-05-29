import { useState, FormEvent } from 'react';
import { DESTINATIONS, TOURS, REVIEWS, Tour } from '../types';

interface HomeViewProps {
  onNavigate: (view: 'home' | 'tours' | 'sustainability' | 'journal' | 'about', filters?: any) => void;
  onBookTour: (tour: Tour) => void;
}

export default function HomeView({ onNavigate, onBookTour }: HomeViewProps) {
  // States for search bars
  const [selectedDestination, setSelectedDestination] = useState('All, Siem Reap, Phnom Penh');
  const [selectedType, setSelectedType] = useState('All, Cultural, Adventure');
  const [selectedDate, setSelectedDate] = useState('Anytime');
  const [selectedTravelers, setSelectedTravelers] = useState('2 travelers');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSearch = () => {
    // Determine filters to pass based on user selection
    const filters: any = {};
    if (selectedDestination && !selectedDestination.includes('All')) {
      filters.destination = selectedDestination;
    }
    if (selectedType && !selectedType.includes('All')) {
      filters.type = selectedType;
    }
    
    onNavigate('tours', filters);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSubscribed(false), 4000);
    }
  };

  const handleInterestClick = (interestType: string) => {
    onNavigate('tours', { type: interestType });
  };

  const handleDestinationClick = (destName: string) => {
    onNavigate('tours', { destination: destName });
  };

  // Curated list of 3 tours shown in main homepage
  const homepageTours = TOURS.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center text-center px-6 overflow-hidden mt-0">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img 
            alt="Angkor Wat Sunset" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCjvCkDkvkU1oqdM9dSfwYbLCI1IvzatDiz9OCRdQNIIAW_0AcPvZ3Veb72nvomwTU9VnHsYzx9VX2gHAz_E-03JBggDqNC_S7jZCIWyGNjmNoiyXnZoUoxGD71vyBNnGoDzKhl2KdcUvD2XQCyPO74s7L8miX9LApSeHG7RhOtv7scnI3w_LUQAI806ETtVbnvVTUzB7Tz-fEWJ7Q_twu2GfHcJTJJ7CEUw8T5GDPS3BV_66JOtxO7vjVzEocq7C10Et3XdtnCWE"
          />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 font-display leading-tight tracking-tight">
            Discover the Magic of Cambodia
          </h1>
          <p className="text-lg md:text-xl text-white/95 mb-10 max-w-2xl mx-auto font-sans font-light">
            From ancient temples to tropical islands — explore Cambodia your way
          </p>

          {/* Floating Search Bar */}
          <div className="bg-white rounded-3xl md:rounded-full p-4 md:p-2 shadow-2xl flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-5xl mx-auto border border-gray-100 text-left">
            <div className="flex-1 flex flex-col items-start px-5 py-2 border-b md:border-b-0 md:border-r border-gray-150">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Destination</label>
              <div className="flex items-center w-full">
                <select 
                  className="bg-transparent border-none focus:ring-0 text-dark font-semibold text-sm w-full p-0 appearance-none cursor-pointer outline-none focus:outline-none"
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                >
                  <option value="All, Siem Reap, Phnom Penh">All, Siem Reap, Phnom Penh</option>
                  <option value="Siem Reap">Siem Reap</option>
                  <option value="Phnom Penh">Phnom Penh</option>
                  <option value="Koh Rong">Koh Rong</option>
                  <option value="Kampot">Kampot</option>
                  <option value="Battambang">Battambang</option>
                  <option value="Mondulkiri">Mondulkiri</option>
                  <option value="Preah Sihanouk">Preah Sihanouk</option>
                  <option value="Kep">Kep</option>
                  <option value="Koh Kong">Koh Kong</option>
                  <option value="Kratié">Kratié</option>
                  <option value="Ratanakiri">Ratanakiri</option>
                  <option value="Kampong Cham">Kampong Cham</option>
                  <option value="Preah Vihear">Preah Vihear</option>
                  <option value="Kampong Thom">Kampong Thom</option>
                </select>
                <span className="material-symbols-outlined text-gray-400 text-lg pointer-events-none ml-1">expand_more</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-start px-5 py-2 border-b md:border-b-0 md:border-r border-gray-150">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Tour Type</label>
              <div className="flex items-center w-full">
                <select 
                  className="bg-transparent border-none focus:ring-0 text-dark font-semibold text-sm w-full p-0 appearance-none cursor-pointer outline-none focus:outline-none"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="All, Cultural, Adventure">All, Cultural, Adventure</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Gastronomy">Gastronomy</option>
                  <option value="History & Memorial">History & Memorial</option>
                </select>
                <span className="material-symbols-outlined text-gray-400 text-lg pointer-events-none ml-1">expand_more</span>
              </div>
            </div>

            <div className="flex-[0.8] flex flex-col items-start px-5 py-2 border-b md:border-b-0 md:border-r border-gray-150">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Date</label>
              <div className="flex items-center w-full">
                <select 
                  className="bg-transparent border-none focus:ring-0 text-dark font-semibold text-sm w-full p-0 appearance-none cursor-pointer outline-none focus:outline-none"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                >
                  <option value="Anytime">Anytime</option>
                  <option value="Next 7 Days">Next 7 Days</option>
                  <option value="Next 30 Days">Next 30 Days</option>
                </select>
                <span className="material-symbols-outlined text-gray-400 text-lg pointer-events-none ml-1">expand_more</span>
              </div>
            </div>

            <div className="flex-[0.8] flex flex-col items-start px-5 py-2 mr-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Travelers</label>
              <div className="flex items-center w-full">
                <select 
                  className="bg-transparent border-none focus:ring-0 text-dark font-semibold text-sm w-full p-0 appearance-none cursor-pointer outline-none focus:outline-none"
                  value={selectedTravelers}
                  onChange={(e) => setSelectedTravelers(e.target.value)}
                >
                  <option value="2 travelers">2 travelers</option>
                  <option value="1 traveler">1 traveler</option>
                  <option value="3+ travelers">3+ travelers</option>
                </select>
                <span className="material-symbols-outlined text-gray-400 text-lg pointer-events-none ml-1">expand_more</span>
              </div>
            </div>

            <button 
              className="bg-primary-container text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-wide hover:brightness-105 active:scale-95 transition-all shadow-md shrink-0 block text-center"
              onClick={handleSearch}
            >
              Search Tours
            </button>
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-dark font-display">Top Destinations</h2>
            <p className="text-gray-500 mt-2">Curated locations for an authentic Cambodian experience</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <button 
              onClick={() => onNavigate('tours', {})} 
              className="px-4 py-2 text-xs font-semibold uppercase border border-gray-200 rounded-full hover:bg-gray-50 flex items-center justify-center transition-all cursor-pointer"
            >
              Explore All Destinations →
            </button>
          </div>
        </div>

        {/* Circular Destination List */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {DESTINATIONS.map((dest) => (
            <div 
              key={dest.name} 
              className="flex flex-col items-center group cursor-pointer"
              onClick={() => handleDestinationClick(dest.name)}
            >
              <div className="w-[100px] h-[100px] rounded-full overflow-hidden mb-3 border-4 border-white shadow-md ring-1 ring-gray-100 relative">
                <img 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={dest.image}
                />
              </div>
              <span className="text-sm font-semibold text-dark group-hover:text-primary-container transition-colors font-display">{dest.name}</span>
              <span className="text-[10px] text-gray-400 mt-0.5">{dest.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Cambodia (Tours) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark font-display">Experience Cambodia</h2>
            <p className="text-gray-500 mt-2">Unforgettable journeys handpicked for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homepageTours.map((tour) => (
              <div 
                key={tour.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col justify-between"
              >
                <div className="relative h-60 overflow-hidden cursor-pointer" onClick={() => onBookTour(tour)}>
                  <img 
                    alt={tour.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={tour.image}
                  />
                  <span className="absolute top-4 left-4 bg-primary-container text-white text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                    {tour.tag}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 mb-2 text-primary-container">
                      <span className="material-symbols-outlined text-sm font-fill">star</span>
                      <span className="material-symbols-outlined text-sm font-fill">star</span>
                      <span className="material-symbols-outlined text-sm font-fill">star</span>
                      <span className="material-symbols-outlined text-sm font-fill">star</span>
                      <span className="material-symbols-outlined text-sm font-fill">star</span>
                      <span className="text-xs text-gray-500 ml-1 font-medium font-sans">({tour.reviewsCount} Reviews)</span>
                    </div>
                    <h3 
                      className="text-lg font-bold text-dark mb-2 font-display hover:text-primary-container transition-colors cursor-pointer"
                      onClick={() => onBookTour(tour)}
                    >
                      {tour.name}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-6 line-clamp-3">
                      {tour.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-[9px] text-gray-400 uppercase font-bold tracking-wider block">From</span>
                      <span className="text-primary-container text-xl font-extrabold">${tour.price.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={() => onBookTour(tour)}
                      className="bg-secondary text-white text-xs font-bold px-5 py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all text-center tracking-wide"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button 
              className="border-2 border-primary-container text-primary-container font-bold px-10 py-3 rounded-lg hover:bg-primary-container hover:text-white transition-all text-xs uppercase tracking-wide cursor-pointer"
              onClick={() => onNavigate('tours', {})}
            >
              View All Tours
            </button>
          </div>
        </div>
      </section>

      {/* Travel by Interest */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-16 font-display">Travel by Interest</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div 
            onClick={() => handleInterestClick('History & Memorial')}
            className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-center gap-4 hover:border-primary-container transition-all cursor-pointer shadow-sm text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-3xl">temple_buddhist</span>
            <span className="text-xs font-bold text-dark font-display leading-tight">Temple & Heritage</span>
          </div>
          <div 
            onClick={() => handleInterestClick('Adventure')}
            className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-center gap-4 hover:border-primary-container transition-all cursor-pointer shadow-sm text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-3xl">beach_access</span>
            <span className="text-xs font-bold text-dark font-display leading-tight">Beach & Island</span>
          </div>
          <div 
            onClick={() => handleInterestClick('Adventure')}
            className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-center gap-4 hover:border-primary-container transition-all cursor-pointer shadow-sm text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-3xl font-fill">eco</span>
            <span className="text-xs font-bold text-dark font-display leading-tight">Eco & Nature</span>
          </div>
          <div 
            onClick={() => handleInterestClick('Gastronomy')}
            className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-center gap-4 hover:border-primary-container transition-all cursor-pointer shadow-sm text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-3xl">restaurant</span>
            <span className="text-xs font-bold text-dark font-display leading-tight">Food & Culture</span>
          </div>
          <div 
            onClick={() => handleInterestClick('Adventure')}
            className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-center gap-4 hover:border-primary-container transition-all cursor-pointer shadow-sm text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-3xl">pedal_bike</span>
            <span className="text-xs font-bold text-dark font-display leading-tight">Adventure & Cycling</span>
          </div>
          <div 
            onClick={() => handleInterestClick('History & Memorial')}
            className="p-6 rounded-2xl bg-white border border-gray-100 flex flex-col items-center gap-4 hover:border-primary-container transition-all cursor-pointer shadow-sm text-center"
          >
            <span className="material-symbols-outlined text-primary-container text-3xl">history_edu</span>
            <span className="text-xs font-bold text-dark font-display leading-tight">History & Memorial</span>
          </div>
        </div>
      </section>

      {/* Why Cambodia */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 relative w-full">
            <img 
              alt="Cambodian Monks" 
              className="rounded-2xl w-full h-[400px] md:h-[480px] object-cover shadow-2xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxT4I3_NWzEhTrbP9qO1E2JOzM6bNHGsflHDJHWhnjPxWrj8_jWNC1xVVB87p_HfBq4TkjEbA_tsPoQXs-tbwxakMQiRVTWyFuPIISAUOypBczZGddAZdBvXh3wsT62bexrjEOFDAXVFE0-F8XR0YpjBC2DZEqk6gfuquWz0vNtwOEhDaxo2ibbWQZPAdVqw_hVHmE2DDMRgCmE9DDOmVZHPttuaKZqwvvGC64h2FpIQRtNHbrBgcHuZjKmUvp5q0qXDAlulua9vU"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary-container p-6 rounded-xl shadow-xl hidden md:block">
              <span className="text-white text-3xl font-bold block font-display">15+</span>
              <span className="text-white/90 text-[9px] font-bold uppercase tracking-widest leading-none font-sans">Years Experience</span>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-dark mb-6 font-display">Why Cambodia?</h2>
            <p className="text-gray-500 font-sans font-light leading-relaxed mb-10 text-sm md:text-base">
              Cambodia is a country that stays with you long after you leave. It's a land where ancient, magnificent history meets breathtaking natural beauty and incredible human resilience.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary-container bg-primary-container/10 rounded-full p-1.5 text-lg">check</span>
                <div>
                  <span className="font-bold text-dark text-sm block font-sans">The Great Angkor:</span>
                  <p className="text-xs text-gray-500 mt-1 font-sans">Home to the world\'s largest religious complex and architectural marvels.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary-container bg-primary-container/10 rounded-full p-1.5 text-lg">check</span>
                <div>
                  <span className="font-bold text-dark text-sm block font-sans">Pristine Islands:</span>
                  <p className="text-xs text-gray-500 mt-1 font-sans">Escape to white sand beaches and bio-luminescent waters of the southern coast.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary-container bg-primary-container/10 rounded-full p-1.5 text-lg">check</span>
                <div>
                  <span className="font-bold text-dark text-sm block font-sans">Khmer Gastronomy:</span>
                  <p className="text-xs text-gray-500 mt-1 font-sans">Discover the complex flavors of Fish Amok and Kampot pepper-infused dishes.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary-container bg-primary-container/10 rounded-full p-1.5 text-lg">check</span>
                <div>
                  <span className="font-bold text-dark text-sm block font-sans">The People:</span>
                  <p className="text-xs text-gray-500 mt-1 font-sans">Experience the world-renowned hospitality and "Kingdom of Wonder" spirit.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-16 bg-primary-container/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="px-4">
            <span className="material-symbols-outlined text-primary-container text-5xl mb-6 font-light">verified_user</span>
            <h3 className="text-lg font-bold text-dark mb-3 font-display">Local Experts</h3>
            <p className="text-gray-500 text-xs leading-relaxed font-sans font-light">
              Our guides are 100% local, sharing beautiful, authentic stories only a native would know.
            </p>
          </div>
          <div className="px-4">
            <span className="material-symbols-outlined text-primary-container text-5xl mb-6 font-light">event_available</span>
            <h3 className="text-lg font-bold text-dark mb-3 font-display">Flexible Cancellation</h3>
            <p className="text-gray-500 text-xs leading-relaxed font-sans font-light">
              Plans change. Cancel up to 24 hours before for a full refund on almost all our tours.
            </p>
          </div>
          <div className="px-4">
            <span className="material-symbols-outlined text-primary-container text-5xl mb-6 font-light">payments</span>
            <h3 className="text-lg font-bold text-dark mb-3 font-display">Best Price Guaranteed</h3>
            <p className="text-gray-500 text-xs leading-relaxed font-sans font-light">
              Found a better price? We'll match it and give you an additional $10 travel credit instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Your Journey Starts Here */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-16 font-display">Your Journey Starts Here</h2>
        <div className="relative max-w-5xl mx-auto">
          {/* Dashed line on desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px border-t border-dashed border-gray-300 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white border-2 border-primary-container rounded-full flex items-center justify-center text-primary-container font-extrabold text-lg mb-6 shadow-sm">
                1
              </div>
              <h3 className="text-md font-bold text-dark mb-2 font-display">Choose Your Tour</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Browse our curated collection of authentic, sustainable Cambodian experiences.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white border-2 border-primary-container rounded-full flex items-center justify-center text-primary-container font-extrabold text-lg mb-6 shadow-sm">
                2
              </div>
              <h3 className="text-md font-bold text-dark mb-2 font-display">Pick a Date</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Select your preferred travel date, option level and group travelers count.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white border-2 border-primary-container rounded-full flex items-center justify-center text-primary-container font-extrabold text-lg mb-6 shadow-sm">
                3
              </div>
              <h3 className="text-md font-bold text-dark mb-2 font-display">Pay & Confirm</h3>
              <p className="text-gray-500 text-xs font-sans leading-relaxed">
                Secure your adventure with our easy, highly encrypted clean booking system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Traveler Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16 font-display">Traveler Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div 
                key={review.id} 
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center gap-1 mb-6 text-primary-container">
                    <span className="material-symbols-outlined text-sm font-fill">star</span>
                    <span className="material-symbols-outlined text-sm font-fill">star</span>
                    <span className="material-symbols-outlined text-sm font-fill">star</span>
                    <span className="material-symbols-outlined text-sm font-fill">star</span>
                    <span className="material-symbols-outlined text-sm font-fill">star</span>
                  </div>
                  <p className="text-gray-600 italic text-sm leading-relaxed mb-8 select-none">
                    {review.text}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden shrink-0 border border-gray-100">
                    <img alt={review.name} className="w-full h-full object-cover" src={review.avatar} />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm font-display">{review.name}</h4>
                    <span className="text-xs text-gray-400 font-sans">{review.country}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-secondary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 pointer-events-none"></div>
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl font-bold font-display mb-6">Get Cambodia Travel Deals & Tips</h2>
          <p className="text-md text-white/80 mb-10 font-sans font-light max-w-lg mx-auto leading-relaxed">
            Join 50,000+ conscious travelers and get exclusive heritage itineraries and seasonal offers delivered to your inbox.
          </p>

          {newsletterSubscribed ? (
            <div className="bg-white/10 p-6 rounded-xl border border-white/20 inline-block animate-fade-in">
              <span className="material-symbols-outlined text-4xl text-primary-container mb-2 font-fill">verified</span>
              <p className="font-semibold text-white">We've added you to our travel circle!</p>
              <p className="text-xs text-white/75 mt-1">Check your inbox for your first seasonal deal digest.</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-6 py-3.5 focus:ring-2 focus:ring-primary-container focus:bg-white focus:text-dark transition-all outline-none placeholder:text-white/60 text-sm" 
                placeholder="Enter your email address" 
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button 
                type="submit"
                className="bg-primary-container text-white px-8 py-3.5 rounded-lg font-bold text-sm tracking-wide hover:brightness-105 active:scale-95 transition-all shadow-md shrink-0 block"
              >
                Subscribe Now
              </button>
            </form>
          )}

          <p className="text-[10px] mt-6 opacity-60">We value your privacy. Unsubscribe at any time with one click.</p>
        </div>
      </section>
    </div>
  );
}
