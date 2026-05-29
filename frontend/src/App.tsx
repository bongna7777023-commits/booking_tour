import { useState } from 'react';
import HomeView from './components/HomeView';
import ToursView from './components/ToursView';
import SustainabilityView from './components/SustainabilityView';
import JournalView from './components/JournalView';
import AboutView from './components/AboutView';
import BookingModal from './components/BookingModal';
import AuthModal from './components/AuthModal';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Tour } from './types';

type ViewState = 'home' | 'tours' | 'sustainability' | 'journal' | 'about';

function AppContent() {
  const { user, loading, logout } = useAuth();
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [activeFilters, setActiveFilters] = useState<any>(null);
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  
  // Mobile navigation drawer toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Success Booking Toast messages list
  const [toasts, setToasts] = useState<string[]>([]);

  const handleNavigate = (view: ViewState, filters?: any) => {
    setCurrentView(view);
    if (filters) {
      setActiveFilters(filters);
    } else {
      setActiveFilters(null);
    }
    // Scroll smoothly to top on view modification
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleBookTourTrigger = (tour: Tour) => {
    setBookingTour(tour);
  };

  const handleConfirmBooking = (bookingDetails: {
    startDate: string;
    endDate: string;
    adults: number;
    children: number;
    totalAmount: number;
  }) => {
    const formattedAmount = bookingDetails.totalAmount.toFixed(2);
    const toastMsg = `Success! Reserved "${bookingTour?.name}" from ${bookingDetails.startDate} for $${formattedAmount}.`;
    
    setToasts(prev => [...prev, toastMsg]);
    
    // Auto remove toast message after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(msg => msg !== toastMsg));
    }, 5000);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-dark font-sans selection:bg-primary-container/20 overflow-x-hidden antialiased">
      
      {/* Toast notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
        {toasts.map((toast, idx) => (
          <div 
            key={idx} 
            className="bg-dark text-white p-4 rounded-xl shadow-2xl flex items-start gap-3 border border-white/10 animate-fade-in"
          >
            <span className="material-symbols-outlined text-primary-container text-[20px] shrink-0 font-fill">verified</span>
            <div className="flex-1">
              <span className="text-[11px] font-bold text-primary-container uppercase tracking-wider block">Booking Success</span>
              <p className="text-xs text-white/90 leading-tight mt-0.5">{toast}</p>
            </div>
            <button 
              onClick={() => setToasts(prev => prev.filter((_, i) => i !== idx))}
              className="text-white/40 hover:text-white transition-colors"
              aria-label="Dismiss"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        ))}
      </div>

      {/* Header Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-standard">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo Link */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3 hover:opacity-90 outline-none transition-opacity text-left bg-transparent border-none p-0 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center border border-primary/5">
              <img 
                alt="KhmerJourney Brand Logo" 
                className="w-full h-full object-cover scale-[1.02]" 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugTUmmHZQm1PuxOrOXU5uSOFrQoa-gIpk1fPAmgYFKBjg-PaevhmzBRD8xaCkBH8f5LNucqCheun83mcI2HZerlZnAI58PrNXBxsGk68tf5O1VUyvNNL7TgklHYL4mDOO7_aPOAI3eEOe85idwDb2vmdYaIakbll7bI0IlniLe4ubq9CakTOiVIqeLovSR1Z-DxzPRjGI2ORshsyDal2RBdw4Verzf25ajMMQdb5JVdunCzNUsRPjpwS3M"
              />
            </div>
            <div>
              <span className="text-md font-black tracking-tight font-display text-dark block leading-none">KhmerJourney</span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-secondary block mt-1 leading-none">Sustainable Tours</span>
            </div>
          </button>

          {/* Desktop Navigation Link Toggles */}
          <nav className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => handleNavigate('home')}
              className={`text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${currentView === 'home' ? 'text-primary-container' : 'text-gray-500 hover:text-dark'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigate('tours')}
              className={`text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${currentView === 'tours' ? 'text-primary-container' : 'text-gray-500 hover:text-dark'}`}
            >
              Tours Catalog
            </button>
            <button 
              onClick={() => handleNavigate('sustainability')}
              className={`text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${currentView === 'sustainability' ? 'text-primary-container' : 'text-gray-500 hover:text-dark'}`}
            >
              Sustainability
            </button>
            <button 
              onClick={() => handleNavigate('journal')}
              className={`text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${currentView === 'journal' ? 'text-primary-container' : 'text-gray-500 hover:text-dark'}`}
            >
              Travel Guides
            </button>
            <button 
              onClick={() => handleNavigate('about')}
              className={`text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${currentView === 'about' ? 'text-primary-container' : 'text-gray-500 hover:text-dark'}`}
            >
              Our Story
            </button>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {loading ? (
              <div className="w-20 h-9 bg-gray-100 rounded-lg animate-pulse" />
            ) : user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600">{user.name}</span>
                <button
                  onClick={logout}
                  className="text-xs font-bold uppercase tracking-wide text-gray-500 hover:text-dark transition-colors cursor-pointer bg-transparent border-none"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowAuth(true)}
                  className="text-xs font-bold uppercase tracking-wide text-gray-500 hover:text-dark transition-colors cursor-pointer bg-transparent border-none px-3 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setShowAuth(true)}
                  className="bg-primary-container text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide cursor-pointer hover:brightness-105 active:scale-95 transition-all shadow-sm"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-dark hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-[26px]">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Mobile Navigation Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-150 bg-white shadow-xl animate-fade-in divide-y divide-gray-100">
            <div className="px-6 py-4 flex flex-col gap-4">
              <button 
                onClick={() => handleNavigate('home')}
                className={`text-xs font-bold uppercase tracking-wider text-left py-1 outline-none ${currentView === 'home' ? 'text-primary-container' : 'text-gray-500'}`}
              >
                Home
              </button>
              <button 
                onClick={() => handleNavigate('tours')}
                className={`text-xs font-bold uppercase tracking-wider text-left py-1 outline-none ${currentView === 'tours' ? 'text-primary-container' : 'text-gray-500'}`}
              >
                Tours Catalog
              </button>
              <button 
                onClick={() => handleNavigate('sustainability')}
                className={`text-xs font-bold uppercase tracking-wider text-left py-1 outline-none ${currentView === 'sustainability' ? 'text-primary-container' : 'text-gray-500'}`}
              >
                Sustainability
              </button>
              <button 
                onClick={() => handleNavigate('journal')}
                className={`text-xs font-bold uppercase tracking-wider text-left py-1 outline-none ${currentView === 'journal' ? 'text-primary-container' : 'text-gray-500'}`}
              >
                Travel Guides
              </button>
              <button 
                onClick={() => handleNavigate('about')}
                className={`text-xs font-bold uppercase tracking-wider text-left py-1 outline-none ${currentView === 'about' ? 'text-primary-container' : 'text-gray-505'}`}
              >
                Our Story
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              {loading ? (
                <div className="w-full h-11 bg-gray-100 rounded-lg animate-pulse" />
              ) : user ? (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-600">Signed in as {user.name}</p>
                  <button
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="w-full border border-gray-200 text-gray-600 py-3 rounded-lg text-center text-xs font-bold uppercase tracking-wide block hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => { setShowAuth(true); setIsMobileMenuOpen(false); }}
                    className="w-full border border-primary-container text-primary-container py-3 rounded-lg text-center text-xs font-bold uppercase tracking-wide block hover:bg-primary-container/5 transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => { setShowAuth(true); setIsMobileMenuOpen(false); }}
                    className="w-full bg-primary-container text-white py-3 rounded-lg text-center text-xs font-bold uppercase tracking-wide block hover:brightness-105 transition-all cursor-pointer"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Render Panel */}
      <main className="flex-1 w-full bg-white">
        {currentView === 'home' && (
          <HomeView onNavigate={handleNavigate} onBookTour={handleBookTourTrigger} />
        )}
        {currentView === 'tours' && (
          <ToursView initialFilters={activeFilters} onBookTour={handleBookTourTrigger} />
        )}
        {currentView === 'sustainability' && (
          <SustainabilityView />
        )}
        {currentView === 'journal' && (
          <JournalView />
        )}
        {currentView === 'about' && (
          <AboutView />
        )}
      </main>

      {/* Footer Branding Links */}
      <footer className="bg-dark text-white border-t border-white/5 pt-20 pb-8 mt-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-white/2 rounded-full -ml-40 -mb-40 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10 relative z-10">
          
          {/* Brand block */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                <img 
                  alt="KhmerJourney Brand Logo circular" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida/ADBb0ugTUmmHZQm1PuxOrOXU5uSOFrQoa-gIpk1fPAmgYFKBjg-PaevhmzBRD8xaCkBH8f5LNucqCheun83mcI2HZerlZnAI58PrNXBxsGk68tf5O1VUyvNNL7TgklHYL4mDOO7_aPOAI3eEOe85idwDb2vmdYaIakbll7bI0IlniLe4ubq9CakTOiVIqeLovSR1Z-DxzPRjGI2ORshsyDal2RBdw4Verzf25ajMMQdb5JVdunCzNUsRPjpwS3M"
                />
              </div>
              <span className="text-sm font-black tracking-tight font-display">KhmerJourney</span>
            </div>
            <p className="text-gray-400 text-xs font-sans font-light leading-relaxed">
              Boutique, eco-conscious travel platform in Cambodia facilitating genuine cultural exchange and direct community preservation grants.
            </p>
            <div className="pt-3 flex gap-4">
              <span className="material-symbols-outlined text-gray-400 hover:text-white transition-colors text-lg cursor-pointer">public</span>
              <span className="material-symbols-outlined text-gray-400 hover:text-white transition-colors text-lg cursor-pointer">chat_bubble</span>
              <span className="material-symbols-outlined text-gray-400 hover:text-white transition-colors text-lg cursor-pointer">local_post_office</span>
            </div>
          </div>

          {/* Quick Nav links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 font-display">Conscious Journeys</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-sans font-light">
              <li>
                <button onClick={() => handleNavigate('tours', { destination: 'Siem Reap' })} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Temples of Siem Reap
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('tours', { destination: 'Phnom Penh' })} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Phnom Penh Heritage Loop
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('tours', { destination: 'Koh Rong' })} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Tropical Koh Rong Samloem
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('tours', { destination: 'Kampot' })} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Slow Cycling in Kampot Farms
                </button>
              </li>
            </ul>
          </div>

          {/* Sustainable Action */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 font-display">Civic Commitments</h4>
            <ul className="space-y-2.5 text-xs text-gray-400 font-sans font-light">
              <li>
                <button onClick={() => handleNavigate('sustainability')} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Conscious Pillars Framework
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('sustainability')} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Siem Reap Village Library
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('sustainability')} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Mangrove Planting Projects
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('sustainability')} className="hover:text-white transition-colors cursor-pointer outline-none">
                  Mekong Plastic Interceptors
                </button>
              </li>
            </ul>
          </div>

          {/* Contact and address */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 font-display">Guardians Office</h4>
            <div className="space-y-3 text-xs text-gray-450 font-sans font-light">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary-container mt-0.5">location_on</span>
                <span>Preah Ang Duong St., Wat Phnom, Phnom Penh, Cambodia</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary-container">local_phone</span>
                <span>+855 23 999 444</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary-container">mail</span>
                <span>expeditions@khmerjourney.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal credentials disclaimer */}
        <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-400 gap-4 relative z-10">
          <span>© {new Date().getFullYear()} KhmerJourney Expeditions Co., Ltd. Licensed with Ministry of Tourism Cambodia.</span>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Terms of Services</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Sustain Plan</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} />
      )}

      {/* Booking Calculator Modal Trigger Backdrop */}
      {bookingTour && (
        <BookingModal 
          tour={bookingTour}
          onClose={() => setBookingTour(null)}
          onConfirm={handleConfirmBooking}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
