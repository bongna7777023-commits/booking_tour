import { useState, useEffect } from 'react';

export default function SustainabilityView() {
  // Live increasing counter values to simulate active booking contributions!
  const [trees, setTrees] = useState(12420);
  const [plasticSaved, setPlasticSaved] = useState(45104);
  const [familiesSupported, setFamiliesSupported] = useState(340);
  
  // Choose active pillar for the interactive tab block
  const [activePillar, setActivePillar] = useState<'society' | 'nature' | 'heritage'>('society');

  useEffect(() => {
    // Increase counters slowly to provide a beautiful, organic "live" impact feel
    const timer = setInterval(() => {
      setTrees(prev => prev + (Math.random() > 0.6 ? 1 : 0));
      setPlasticSaved(prev => prev + (Math.random() > 0.4 ? 2 : 0));
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const pillars = {
    society: {
      title: 'Support and Empower Local Communities',
      tagline: 'Keeping 80%+ of travel expenditures directly within the host villages.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhKVaGTAN_Fa9WzAX0lQ62Z6jWJy0AzQBMK-_2_ZhThJ7BWRC4z6dppBtYvmL9ddrAIwNnSKA2VvCRB_jjmVmWMN6tunT0g-2oxl7esZHZtAujd9KziT_C_ODZjDzIEbH-eu8tVNAkn3coi89xTgxNIM41FcqxS4kuSd3u-AWfSLqOkQSiqP-vrzLErA5f81kc-7Kr_pBjW_j9xKdNzRfZCRYG3jfCXWHZlc74ML2Lf9G7K42L4rmyRfow4vfiSkTyR4znJRGfy88',
      description: 'We believe travel should enrich the destination first and foremost. Our tours are structured in direct partnership with cooperative farming societies and local artisan guilds, ensuring a highly equitable wage distribution.',
      checklist: [
        'Guides and drivers are compensated 25% above state minimum standards.',
        'We support local schools through the Siem Reap Library Foundation.',
        'Authentic artisan communities receive direct grants from your bookings.',
        'No intermediate agencies — travelers pay directly for cultural services.'
      ]
    },
    nature: {
      title: 'Biodiversity Restorations & Forests Preservation',
      tagline: 'Protecting Southeast Asia\'s largest remaining pristine rainforest.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDx8qIHiCB23CJJbAcftykbP9KflXiwTUiAKwipGOIHg1vmhYKaLZD4PmNHsUXktNy0iFWl_p3pvuoGLkh95A32WX28w7LmnLS4TvQrBxVfNuy-oI6eKi1S7XjXvO2NByf5L0HCnvhTmXFlBnsfsmlccvjV-HvT9p1u4mwM1JkxUU00PJc8aDSLmaMmBwfLtuuI1u7zhzmQGqdVd4cfLmnZHkF0SiVbqLBIWQah8Y4lVNri3yksgVRFAad_XfKJHpy89i71_4nWqVM',
      description: 'From the dense Cardamom Rainforest to the sensitive coral networks of Koh Rong, we actively audit our tours to guarantee they cause zero harm and actively reverse environmental damage.',
      checklist: [
        '1 booked tour = 1 native mangrove seedling planted in southern marshes.',
        'Strict zero-single-use-plastic policy across all transport and accommodations.',
        'Direct financial backing of Cardamom Rangers anti-poaching patrols.',
        'Low-impact hiking trails curated to preserve sensitive woodland layers.'
      ]
    },
    heritage: {
      title: 'Preservation of Traditional Khmer Craft & Sandstone Relics',
      tagline: 'Holding strict structural and cultural ethics when visiting sacred spaces.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARhWFA236R285NPM7SS67lL11Ci6V3DTaWLn4LLgAS3iVouqC6ydm0ItwJT37CzRfyKc7F4O8gPLAHTWtEVFlabygacevlvAAV6n3DVw9hA25_x4JDxDPOsAZAef5ma9JP9psfMdszmMJ3Sn_HzSxf482VSDw5lI5VZx1SGRzQIRnYQHayP3HQeYw3YNP9Jfpb7tPvPpJs9qYmxGe9qHtXXMkqZzqwZmHp2SUcGqan5IJs_MDc-YtZ68amCmTgxnQdm36Bhv7mDXw',
      description: 'Sandstone temples are delicate relics of humankind\'s grand creativity. We educate travelers and guides on code-of-conduct models to protect bas-relief designs from touching and oil residue.',
      checklist: [
        'Temples of Angkor Code of Conduct integrated in every tour.',
        'Continuous funding of sandstone restoration apprenticeship programs.',
        'Promotion of lesser-visited remote temples to prevent overcrowding.',
        'Revitalizing oral folklore, mythologies and epic legends with elders.'
      ]
    }
  };

  const activeData = pillars[activePillar];

  return (
    <div className="animate-fade-in">
      {/* Sustainability Sub-Hero */}
      <section className="relative h-[320px] w-full flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10"></div>
          <img 
            alt="Sustainability mountain views" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrGVPfbTgfFLy9InFbBYUC-wKMU9obEFGw9_195Zgn0sbA_5KfXD9FJ4mhkFIuqIeA7MeGMvYWtDgaeaoY4njWBozMBH4HnWMvDn6yEpn1bhvBi9nX9ZxGGrIpczqoYn6lhbZa5drKn8TFNubnty0rLnJdoDRFXqyoiuLyc_eSjIiv-XfXcdIjft8Ul6lZBucQT178AGZWB0B3kCr2GOrTZu-uctfCnUQJ7UwApo_-0x6b1mr1Zs8QkaUehD9C4B2hi3xV8ykygv0"
          />
        </div>
        
        <div className="relative z-20 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            Our Sustainability Promise
          </h1>
          <p className="text-sm md:text-base text-white/90 font-sans font-light">
            We are dedicated to ensuring your explorations actively preserve Cambodia\'s beautiful ecosystems and support its magnificent communities.
          </p>
        </div>
      </section>

      {/* Sustainable Metrics Stats Board */}
      <section className="py-12 bg-white max-w-7xl mx-auto px-6 relative -mt-8 z-20">
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center">
          <div className="text-center">
            <span className="material-symbols-outlined text-[44px] text-secondary mb-3">forest</span>
            <span className="block text-3xl font-extrabold text-dark font-display">{trees.toLocaleString()}</span>
            <span className="text-xs font-semibold text-gray-450 uppercase tracking-wider uppercase mt-1 block">Plantings Secured</span>
          </div>

          <div className="text-center border-t sm:border-t-0 sm:border-x border-gray-150 w-full px-6 py-6 sm:py-0">
            <span className="material-symbols-outlined text-[44px] text-secondary mb-3">delete_sweep</span>
            <span className="block text-3xl font-extrabold text-dark font-display">{plasticSaved.toLocaleString()}</span>
            <span className="text-xs font-semibold text-gray-450 uppercase tracking-wider uppercase mt-1 block">Bottles Diverted (Lbs)</span>
          </div>

          <div className="text-center">
            <span className="material-symbols-outlined text-[44px] text-secondary mb-3">diversity_3</span>
            <span className="block text-3xl font-extrabold text-dark font-display">{familiesSupported}</span>
            <span className="text-xs font-semibold text-gray-450 uppercase tracking-wider uppercase mt-1 block">Coop Families Empowered</span>
          </div>
        </div>
      </section>

      {/* Interactive Pillars Section */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-dark font-display">Conscious Pillar Framework</h2>
          <p className="text-gray-550 mt-2 font-sans font-light max-w-md mx-auto text-sm">
            How we weave environmental preservation, heritage guardianship, and financial equality into every itinerary.
          </p>
        </div>

        {/* Pillars Tab Buttons layout */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mb-12">
          <button 
            type="button"
            className={`flex-1 max-w-[240px] p-4 rounded-xl border flex items-center justify-center gap-3 font-semibold text-sm transition-all text-left group cursor-pointer ${activePillar === 'society' ? 'border-secondary bg-secondary/5 text-secondary shadow-sm' : 'border-gray-250 bg-white text-gray-500 hover:border-gray-400'}`}
            onClick={() => setActivePillar('society')}
          >
            <span className="material-symbols-outlined text-xl">cottage</span>
            <span>Social Equality</span>
          </button>
          
          <button 
            type="button"
            className={`flex-1 max-w-[240px] p-4 rounded-xl border flex items-center justify-center gap-3 font-semibold text-sm transition-all text-left group cursor-pointer ${activePillar === 'nature' ? 'border-secondary bg-secondary/5 text-secondary shadow-sm' : 'border-gray-250 bg-white text-gray-500 hover:border-gray-400'}`}
            onClick={() => setActivePillar('nature')}
          >
            <span className="material-symbols-outlined text-xl">yard</span>
            <span>Nature Restorations</span>
          </button>

          <button 
            type="button"
            className={`flex-1 max-w-[240px] p-4 rounded-xl border flex items-center justify-center gap-3 font-semibold text-sm transition-all text-left group cursor-pointer ${activePillar === 'heritage' ? 'border-secondary bg-secondary/5 text-secondary shadow-sm' : 'border-gray-250 bg-white text-gray-500 hover:border-gray-400'}`}
            onClick={() => setActivePillar('heritage')}
          >
            <span className="material-symbols-outlined text-xl">gavel</span>
            <span>Heritage Integrity</span>
          </button>
        </div>

        {/* Core Pillar Description Block */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-10 border border-gray-150 flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 w-full">
            <img 
              alt={activeData.title} 
              className="rounded-xl w-full h-[300px] object-cover shadow-md" 
              src={activeData.image}
            />
          </div>
          <div className="flex-1 space-y-6">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider font-sans block">
              Pillar Focus
            </span>
            <h3 className="text-2xl font-bold text-dark font-display leading-tight">{activeData.title}</h3>
            <p className="text-gray-550 border-l-2 border-secondary pl-4 italic text-xs font-sans">
              {activeData.tagline}
            </p>
            <p className="text-gray-605 text-sm font-sans font-light leading-relaxed">
              {activeData.description}
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-150">
              {activeData.checklist.map((item, idx) => (
                <li key={idx} className="flex gap-2 text-xs text-gray-650 items-start font-medium">
                  <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sustainable Community Projects */}
      <section className="py-20 bg-gray-55 border-y border-gray-150">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark font-display">Active Community Impact Projects</h2>
            <p className="text-gray-500 mt-2 font-sans font-light max-w-sm mx-auto text-xs">
              Every curated booking channels financial donations directly back to grassroots projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-4">
              <span className="material-symbols-outlined text-secondary text-[40px] font-light">school</span>
              <h4 className="text-md font-bold text-dark font-display">Siem Reap Kids Library</h4>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                We supply physical books, digital tablets, and fund full-time English & computer training programs in rural villages near Angkor temples.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-4">
              <span className="material-symbols-outlined text-secondary text-[40px] font-light">water_drop</span>
              <h4 className="text-md font-bold text-dark font-display">Mekong River Clean Up Project</h4>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                Continuous waste collection and floating cleanup traps in Phnom Penh river tributaries to prevent plastic flow into oceans.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-4">
              <span className="material-symbols-outlined text-secondary text-[40px] font-light">local_pharmacy</span>
              <h4 className="text-md font-bold text-dark font-display">Rural Mobile Healthcare Grants</h4>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">
                Funding basic maternal health supplies, emergency medical transit, and clean drinking water filtration systems for remote weaving families.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
