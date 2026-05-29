import { useState, useMemo, useEffect } from 'react';
import { TOURS, Tour } from '../types';

interface ToursViewProps {
  initialFilters?: {
    destination?: string;
    type?: string;
  };
  onBookTour: (tour: Tour) => void;
}

export default function ToursView({ initialFilters, onBookTour }: ToursViewProps) {
  // Views display toggle
  const [isGridView, setIsGridView] = useState(true);

  // Filter conditions
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedDuration, setSelectedDuration] = useState<string>('All');
  const [priceMax, setPriceMax] = useState<number>(350);

  // Sorting
  const [sortBy, setSortBy] = useState<string>('default');

  // Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Sync initial filters passed from home screen
  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.destination) {
        setSelectedDestination(initialFilters.destination);
      }
      if (initialFilters.type) {
        setSelectedType(initialFilters.type);
      }
      // Reset page back to 1
      setCurrentPage(1);
    }
  }, [initialFilters]);

  // Compute filtered tours list
  const filteredTours = useMemo(() => {
    return TOURS.filter(tour => {
      // Search matching
      const matchesSearch = tour.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tour.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Destination matching
      const matchesDestination = selectedDestination === 'All' || tour.destination === selectedDestination;

      // Type matching
      const matchesType = selectedType === 'All' || tour.type === selectedType;

      // Duration matching
      const matchesDuration = selectedDuration === 'All' || tour.duration === selectedDuration;

      // Price matching
      const matchesPrice = tour.price <= priceMax;

      return matchesSearch && matchesDestination && matchesType && matchesDuration && matchesPrice;
    });
  }, [searchQuery, selectedDestination, selectedType, selectedDuration, priceMax]);

  // Sort filtered list
  const sortedTours = useMemo(() => {
    const list = [...filteredTours];
    if (sortBy === 'price-asc') {
      return list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      return list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      return list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    }
    return list; // default natural list
  }, [filteredTours, sortBy]);

  // Paginate list
  const totalPages = Math.ceil(sortedTours.length / itemsPerPage);
  const paginatedTours = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedTours.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedTours, currentPage]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDestination('All');
    setSelectedType('All');
    setSelectedDuration('All');
    setPriceMax(350);
    setSortBy('default');
    setCurrentPage(1);
  };

  // Safe checks if currentPage is exceeding totalPages
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  return (
    <div className="animate-fade-in">
      {/* Tours Custom Sub-Hero Banner */}
      <section className="relative h-[280px] w-full flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10"></div>
          <img 
            alt="Beautiful Cambodian Mountains" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD47C_NZtpI9Dui_rrvxT5IBNDIWl53poOFlEAU3Ru1-klnbA1gPrRuo-RIlKZPozbk01J854GGagJFqQ9RiGYiyJE-ANwsySrOz1BZqGqZi36XimHbZnLmGnWbM0DKHBgV5kwYub2w6gMzmYvSF7qyfcgACRUNDQE5BLWnIG7j1S6Zsjjh40Gz3_51Kq_otpS6y8wHkV0Oi-OKDbNG2GOrgNanFh3WO7W9B_BoaF1IMuhb61b-r_KuxapLwztTTOZHCmgTJVkUpEU"
          />
        </div>
        
        <div className="relative z-20 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            Explore Our Tours
          </h1>
          <p className="text-sm md:text-base text-white/90 font-sans font-light">
            Carefully curated local boutique experiences created to preserve our ecology and celebrate Khmer heritage.
          </p>
        </div>
      </section>

      {/* Main Tours Explorer Area */}
      <section className="py-12 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Filters Sidebar Card */}
          <div className="w-full lg:w-[300px] shrink-0">
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24 space-y-8">
              <div className="flex justify-between items-center pb-4 border-b border-gray-150">
                <span className="font-bold text-dark font-display flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary-container">tune</span>
                  Filter Journeys
                </span>
                <button 
                  onClick={handleResetFilters}
                  className="text-xs font-semibold text-primary-container hover:underline cursor-pointer"
                >
                  Reset All
                </button>
              </div>

              {/* Search input inside filters */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Search keyword</label>
                <div className="relative">
                  <input 
                    className="w-full h-10 pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none text-xs text-dark"
                    placeholder="e.g. Angkor, sunrise, food" 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  />
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
                </div>
              </div>

              {/* Destination Filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Destination</label>
                <select 
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:bg-white outline-none cursor-pointer text-xs text-dark font-semibold"
                  value={selectedDestination}
                  onChange={(e) => { setSelectedDestination(e.target.value); setCurrentPage(1); }}
                >
                  <option value="All">All Destinations</option>
                  <option value="Siem Reap">Siem Reap</option>
                  <option value="Phnom Penh">Phnom Penh</option>
                  <option value="Kampot">Kampot</option>
                  <option value="Battambang">Battambang</option>
                  <option value="Mondulkiri">Mondulkiri</option>
                  <option value="Preah Sihanouk">Preah Sihanouk</option>
                  <option value="Koh Rong">Koh Rong</option>
                  <option value="Kep">Kep</option>
                  <option value="Koh Kong">Koh Kong</option>
                  <option value="Kratié">Kratié</option>
                  <option value="Ratanakiri">Ratanakiri</option>
                  <option value="Kampong Cham">Kampong Cham</option>
                  <option value="Preah Vihear">Preah Vihear</option>
                  <option value="Kampong Thom">Kampong Thom</option>
                  <option value="Banteay Meanchey">Banteay Meanchey</option>
                  <option value="Kampong Speu">Kampong Speu</option>
                  <option value="Kampong Chhnang">Kampong Chhnang</option>
                  <option value="Kandal">Kandal</option>
                  <option value="Takéo">Takéo</option>
                  <option value="Pursat">Pursat</option>
                  <option value="Prey Veng">Prey Veng</option>
                  <option value="Svay Rieng">Svay Rieng</option>
                  <option value="Stung Treng">Stung Treng</option>
                  <option value="Oddar Meanchey">Oddar Meanchey</option>
                  <option value="Pailin">Pailin</option>
                  <option value="Tboung Khmum">Tboung Khmum</option>
                </select>
              </div>

              {/* Type Category Filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Activity Category</label>
                <select 
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:bg-white outline-none cursor-pointer text-xs text-dark font-semibold"
                  value={selectedType}
                  onChange={(e) => { setSelectedType(e.target.value); setCurrentPage(1); }}
                >
                  <option value="All">All Categories</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Gastronomy">Gastronomy</option>
                  <option value="History & Memorial">History & Memorial</option>
                </select>
              </div>

              {/* Duration filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Duration</label>
                <div className="flex flex-col gap-2">
                  {['All', 'Half Day', 'Full Day', '3-day', 'Multi-day'].map((dur) => (
                    <label key={dur} className="flex items-center gap-2.5 text-xs text-gray-650 font-medium cursor-pointer">
                      <input 
                        type="radio" 
                        name="duration"
                        checked={selectedDuration === dur}
                        onChange={() => { setSelectedDuration(dur); setCurrentPage(1); }}
                        className="accent-primary-container"
                      />
                      <span>{dur === 'All' ? 'All Durations' : dur}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-wider">
                  <span>Max Budget</span>
                  <span className="text-primary-container font-extrabold text-sm font-display">${priceMax}</span>
                </div>
                <input 
                  type="range" 
                  min="30" 
                  max="350" 
                  step="5"
                  className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary-container" 
                  value={priceMax}
                  onChange={(e) => { setPriceMax(Number(e.target.value)); setCurrentPage(1); }}
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                  <span>$30</span>
                  <span>$150</span>
                  <span>$350</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Grid / List Panel */}
          <div className="flex-1 space-y-6">
            
            {/* Sort & Grid-List Header Controls */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-gray-500 font-medium">
                Showing <span className="font-bold text-dark">{sortedTours.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}</span> - <span className="font-bold text-dark">{Math.min(currentPage * itemsPerPage, sortedTours.length)}</span> of <span className="font-bold text-dark">{sortedTours.length}</span> authentic journeys
              </span>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                {/* Sort Option */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 whitespace-nowrap">Sort By:</span>
                  <select 
                    className="h-9 px-2 bg-gray-50 border border-gray-250 rounded-lg focus:ring-1 focus:ring-primary-container outline-none cursor-pointer text-xs text-dark font-sans"
                    value={sortBy}
                    onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
                  >
                    <option value="default">Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Rating: Highest Reviews</option>
                  </select>
                </div>

                {/* Grid vs List Toggles */}
                <div className="flex items-center border border-gray-250 rounded-lg overflow-hidden shrink-0">
                  <button 
                    onClick={() => setIsGridView(true)}
                    className={`p-1.5 flex items-center justify-center transition-all ${isGridView ? 'bg-primary-container text-white' : 'bg-white hover:bg-gray-50 text-gray-500'}`}
                    aria-label="Grid view"
                  >
                    <span className="material-symbols-outlined text-[18px]">grid_view</span>
                  </button>
                  <button 
                    onClick={() => setIsGridView(false)}
                    className={`p-1.5 flex items-center justify-center transition-all ${!isGridView ? 'bg-primary-container text-white' : 'bg-white hover:bg-gray-50 text-gray-500'}`}
                    aria-label="List view"
                  >
                    <span className="material-symbols-outlined text-[18px]">view_list</span>
                  </button>
                </div>
              </div>
            </div>

            {sortedTours.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-sm flex flex-col items-center justify-center min-h-[350px]">
                <span className="material-symbols-outlined text-gray-300 text-6xl mb-4 font-light">travel_explore</span>
                <h3 className="text-xl font-bold text-dark mb-2 font-display">No Journeys Match Your Search</h3>
                <p className="text-gray-500 max-w-sm text-xs leading-relaxed mb-6">
                  Try adjusting your budget, changing the category filters or typing a general word like "temple" or "beach".
                </p>
                <button 
                  onClick={handleResetFilters}
                  className="bg-primary-container text-white text-xs font-bold px-6 py-3 rounded-lg hover:brightness-105 active:scale-95 transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            ) : isGridView ? (
              /* Grid Layout */
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedTours.map((tour) => (
                  <div 
                    key={tour.id} 
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col justify-between"
                  >
                    <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => onBookTour(tour)}>
                      <img 
                        alt={tour.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 animate-progressive" 
                        src={tour.image}
                      />
                      <span className="absolute top-3 left-3 bg-primary-container text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {tour.tag}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1 mb-2 text-primary-container">
                          <span className="material-symbols-outlined text-xs font-fill">star</span>
                          <span className="text-[10px] font-bold text-dark font-sans">{tour.rating}</span>
                          <span className="text-[10px] text-gray-500 font-medium">({tour.reviewsCount} reviews)</span>
                        </div>
                        <h3 
                          className="text-sm font-bold text-dark mb-1.5 font-display line-clamp-1 hover:text-primary-container transition-colors cursor-pointer"
                          onClick={() => onBookTour(tour)}
                        >
                          {tour.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-3.5">
                          <div className="flex items-center gap-1 text-gray-500 text-[10px]">
                            <span className="material-symbols-outlined text-[12px]">schedule</span>
                            <span>{tour.duration}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500 text-[10px] border-l border-gray-200 pl-2">
                            <span className="material-symbols-outlined text-[12px]">location_on</span>
                            <span>{tour.destination}</span>
                          </div>
                        </div>
                        <p className="text-gray-500 text-[11px] leading-relaxed mb-4 line-clamp-3">
                          {tour.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-gray-100">
                        <div>
                          <span className="text-[8px] text-gray-400 uppercase font-bold tracking-wider block">From</span>
                          <span className="text-primary-container text-md font-bold">${tour.price.toFixed(2)}</span>
                        </div>
                        <button 
                          onClick={() => onBookTour(tour)}
                          className="bg-secondary text-white text-[10px] font-bold px-4 py-2.5 rounded-md hover:brightness-110 active:scale-95 transition-all text-center"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* List Layout */
              <div className="flex flex-col gap-6">
                {paginatedTours.map((tour) => (
                  <div 
                    key={tour.id} 
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col md:flex-row"
                  >
                    <div className="relative w-full md:w-[240px] h-48 shrink-0 overflow-hidden cursor-pointer" onClick={() => onBookTour(tour)}>
                      <img 
                        alt={tour.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        src={tour.image}
                      />
                      <span className="absolute top-4 left-4 bg-primary-container text-white text-[8px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {tour.tag}
                      </span>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider bg-secondary-container/10 px-2 py-1 rounded">
                            {tour.type}
                          </span>
                          <div className="flex items-center gap-1 text-primary-container">
                            <span className="material-symbols-outlined text-xs font-fill">star</span>
                            <span className="text-[11px] font-bold text-dark font-sans">{tour.rating}</span>
                            <span className="text-[11px] text-gray-500 font-medium">({tour.reviewsCount} reviews)</span>
                          </div>
                        </div>

                        <h3 
                          className="text-md font-bold text-dark mb-1.5 font-display hover:text-primary-container transition-colors cursor-pointer"
                          onClick={() => onBookTour(tour)}
                        >
                          {tour.name}
                        </h3>

                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1 text-gray-500 text-xs">
                            <span className="material-symbols-outlined text-[13px]">schedule</span>
                            <span>{tour.duration}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500 text-xs border-l border-gray-200 pl-4">
                            <span className="material-symbols-outlined text-[13px]">location_on</span>
                            <span>{tour.destination}, Cambodia</span>
                          </div>
                        </div>

                        <p className="text-gray-500 text-xs leading-relaxed max-w-2xl">
                          {tour.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-100 mt-4">
                        <div>
                          <span className="text-[8px] text-gray-400 uppercase font-bold tracking-wider block">Price per adult</span>
                          <span className="text-primary-container text-md font-bold">${tour.price.toFixed(2)}</span>
                        </div>
                        <button 
                          onClick={() => onBookTour(tour)}
                          className="bg-secondary text-white text-xs font-bold px-5 py-2.5 rounded-lg hover:brightness-110 active:scale-95 transition-all text-center"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 pt-8">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-9 h-9 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-55 text-gray-500 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer"
                  aria-label="Previous page"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs transition-colors cursor-pointer ${currentPage === i + 1 ? 'bg-primary-container text-white' : 'bg-white hover:bg-gray-55 text-gray-650'}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-55 text-gray-500 disabled:opacity-40 disabled:hover:bg-white transition-colors cursor-pointer"
                  aria-label="Next page"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
