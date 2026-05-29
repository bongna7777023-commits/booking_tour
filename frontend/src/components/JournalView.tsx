import { useState, useMemo } from 'react';
import { ARTICLES, Article } from '../types';

export default function JournalView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  // Filtered lists of articles
  const filteredArticles = useMemo(() => {
    return ARTICLES.filter(art => {
      const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            art.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const featuredArticle = useMemo(() => {
    return ARTICLES.find(art => art.featured) || ARTICLES[0];
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Journal Header Banner */}
      <section className="relative h-[280px] w-full flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10"></div>
          <img 
            alt="Sunrise river views" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcssQFeJZj30aZWvZXW5Z6qWdgE5kzl64jS5v35DMXXXIlwqhy9XtZB2Pskppv2-Q_BCBhRFzLz_aoU3PP2nrdCSXhL_hMSaFCYQhoGrPlwatEUhzh2-biIX8QnyvtXODw4EkbF_SA4ezHr4pO1utB_Sv7B4LarIglEAYo8wTY97pbVBoon1ERd7DaZh2U43OWNFx1IwBvCzVKWEMh_VXrz_8HUHsGo34weXqvLJdW5mjVtu7GNo17rXNUvgUpcruxumW5Co4d-bI"
          />
        </div>
        
        <div className="relative z-20 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            The Cambodia Journal
          </h1>
          <p className="text-sm md:text-base text-white/95 font-sans font-light">
            Insights, cultural stories, and sustainable travel guides written by local experts & slow travel guides.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="py-16 max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Featured Big Article (Visible if matching and no category constraints are filtering it) */}
        {selectedCategory === 'All' && searchQuery === '' && (
          <div 
            className="bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 cursor-pointer group"
            onClick={() => setActiveArticle(featuredArticle)}
          >
            <div className="lg:col-span-7 h-[300px] lg:h-[450px] relative overflow-hidden">
              <img 
                alt={featuredArticle.title} 
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" 
                src={featuredArticle.image}
              />
              <span className="absolute top-6 left-6 bg-primary-container text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-wider uppercase">
                Featured Story
              </span>
            </div>
            
            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest block font-sans">
                  {featuredArticle.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-dark font-display leading-tight group-hover:text-primary-container transition-colors">
                  {featuredArticle.title}
                </h2>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                  <span>By {featuredArticle.author}</span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed font-sans font-light">
                  {featuredArticle.description}
                </p>
              </div>

              <div className="pt-8 border-t border-gray-100 flex items-center justify-between text-primary-container font-extrabold text-xs uppercase tracking-wider group-hover:translate-x-1.5 transition-transform duration-300 align-middle">
                <span>Read Story →</span>
                <span className="material-symbols-outlined text-[20px]">book</span>
              </div>
            </div>
          </div>
        )}

        {/* Filters and Search Dashboard */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-150 pb-8">
          
          {/* Horizontal category tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar pb-2 md:pb-0">
            {['All', 'Culture', 'Sustainability', 'Travel Guides', 'Food', 'Photography'].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`px-5 py-2.5 rounded-full font-semibold text-xs transition-all tracking-wide shrink-0 cursor-pointer ${selectedCategory === cat ? 'bg-secondary text-white shadow-sm' : 'bg-gray-100 hover:bg-gray-200 text-gray-550'}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar Input */}
          <div className="relative w-full md:w-72">
            <input 
              className="w-full h-10 pl-10 pr-4 bg-gray-50 border border-gray-255 rounded-full focus:ring-2 focus:ring-primary-container focus:bg-white outline-none text-xs text-dark"
              placeholder="Search articles..." 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
          </div>
        </div>

        {/* Articles List Grid */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-20 flex flex-col items-center justify-center bg-gray-50 border border-dotted border-gray-250 rounded-2xl">
            <span className="material-symbols-outlined text-gray-450 text-5xl mb-4 font-light">feed</span>
            <h3 className="text-md font-bold text-dark mb-1 font-display">No stories found</h3>
            <p className="text-xs text-gray-400 max-w-sm">Try choosing another category tab or broadening your query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((art) => (
              <div 
                key={art.id} 
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                onClick={() => setActiveArticle(art)}
              >
                <div className="h-52 overflow-hidden relative">
                  <img 
                    alt={art.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={art.image}
                  />
                  <span className="absolute top-4 left-4 bg-white/95 text-dark font-display text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider uppercase shadow-sm">
                    {art.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] text-gray-450 font-semibold font-sans">
                      <span>{art.date}</span>
                      <span>•</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="text-md font-bold text-dark leading-tight group-hover:text-primary-container transition-colors font-display line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-gray-500 text-xs font-sans font-light leading-relaxed line-clamp-3">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-gray-100 mt-6 flex justify-between items-center text-xs text-primary-container font-extrabold uppercase tracking-wide group-hover:text-primary-container">
                    <span>Read Article</span>
                    <span className="material-symbols-outlined text-md font-fill">arrow_forward</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Article Overlay Modal Reader */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden relative transform transition-all duration-300 max-h-[90vh] flex flex-col justify-between">
            
            {/* Modal Scrollable Container */}
            <div className="overflow-y-auto flex-1 p-6 md:p-10 space-y-6">
              
              {/* Image banner */}
              <div className="h-64 md:h-80 -mx-6 md:-mx-10 -mt-6 md:-mt-10 overflow-hidden relative">
                <img alt={activeArticle.title} className="w-full h-full object-cover" src={activeArticle.image} />
                <span className="absolute top-6 left-6 bg-secondary text-white font-display text-xs font-semibold px-4 py-2 rounded-full uppercase tracking-wider shadow-md">
                  {activeArticle.category}
                </span>

                {/* Close Button Floating */}
                <button 
                  onClick={() => setActiveArticle(null)}
                  className="absolute right-6 top-6 bg-white/90 text-dark p-2 rounded-full cursor-pointer hover:bg-white transition-colors shadow-md z-10 flex items-center justify-center"
                  aria-label="Close reader"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              {/* Story Heading */}
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-dark font-display leading-tight">{activeArticle.title}</h2>
                <div className="flex items-center gap-3 text-xs text-gray-450 border-b border-gray-100 pb-4">
                  <span>Written By: <span className="font-bold text-dark">{activeArticle.author}</span></span>
                  <span>•</span>
                  <span>{activeArticle.date}</span>
                  <span>•</span>
                  <span>{activeArticle.readTime}</span>
                </div>
              </div>

              {/* Story Content Prose */}
              <div className="text-sm font-sans text-gray-700 leading-relaxed space-y-4">
                <p className="font-medium text-dark text-base">{activeArticle.description}</p>
                <p>
                  Cambodia's ancient soil holds infinite stories of grace and design. When stepping into these locations, one experiences the warmth of of local communities, the wisdom of ancestral crafts, and a majestic nature that calls for quiet appreciation.
                </p>
                <div className="bg-primary/5 border-l-4 border-primary-container p-4 rounded-r-xl italic text-gray-650 my-6 text-[13px] font-sans">
                  "Sustainable travel is not about checking places off a list. It is about allowing a destination to change you, and taking steps to make sure your temporary footprint preserves its natural, delicate brilliance." Culture Reporter
                </div>
                <p>
                  To explore sustainably, we suggest selecting walking tours, interacting warmly with certified historical guides, eating from locally sourced street markets, and supporting silk weavers by purchasing gifts directly from their homes on Silk Island.
                </p>
                <p>
                  Thank you for being part of KhmerJourney's circular tourism circle. Your presence contributes directly to native mangrove plantings and local library grants across Cambodia.
                </p>
              </div>
            </div>

            {/* Modal Bottom Action Status */}
            <div className="bg-gray-50 border-t border-gray-100 p-4 shrink-0 flex justify-end gap-2">
              <button 
                onClick={() => setActiveArticle(null)}
                className="bg-dark text-white text-xs font-bold px-6 py-2.5 rounded-lg hover:brightness-110 active:scale-95 transition-all text-center"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
