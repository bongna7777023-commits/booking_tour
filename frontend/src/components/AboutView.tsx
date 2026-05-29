import { useState, FormEvent } from 'react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  quote: string;
}

const TEAM: TeamMember[] = [
  {
    id: 'sothy',
    name: 'Sothy Chan',
    role: 'Co-Founder & Chief Historian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDS5EozIewuWfo_ilU5vrkzJXLrNrEfFMsPLYPDDduEP8CSqxL8jAtzrLpEqUS-QZXVGEhBC_KL9kNMwR7emwueXg5rMNZb-jahoZdrDLLaan0chOrID6sCXDvzn3VFys6oIzM8XrgnQUOLG--REVkA9VgOp2ienzdiNIqnPkWRHIFrqq1saOveMWuG3F1B5PdBcg6AcnVYyPxUNgzzsY76iQoKlyeBaP-z1NSWHcOunjcrbgYa2AYqEOmVOm9oE7tq8CxxdHpQxfw',
    bio: 'Born in Siem Reap, Sothy holds a master’s in Khmer Epigraphy. He has guided historical explorations for 12+ years and ensures our itineraries honor history with unmatched cultural precision.',
    quote: '"Each sandstone carving tells a story of cosmic balance. Our mission is to let travelers feel that ancient rhythm without disrupting it."'
  },
  {
    id: 'malis',
    name: 'Malis Keo',
    role: 'Operations & Community Coordinator',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcdsoOhZM79HqDP10dLg9ux5cbV9MygNC-UDqeADLWbVdchVY9e9jDP07VZxTPOPzJH1o1DPdDk_wQUAYgxN0QhdM2-Rzyo9nCXvCGTDyHgone7vrXaMRD2xNGUkMYImUBxHvUlYn_v4GnxX3EhJEx9VuBr6uro3Wl1Qx3TeI9hYsD5qmuczyr9OKkOXByRSpYUnG_kTABjl5RGM6oAUhLGi8NM_mUUs2vntDcYxf7b1NgUtyhWpKs_95c6BYWW_xDy9LUHDiCt_g',
    bio: 'Malis liaisons directly with our 34 agricultural and weaving cooperative societies. She designs fair compensation models so that travel dollars directly enrich local families.',
    quote: '"Conscious travel is about ensuring the ladies at the loom and farmers in the field benefit as much from tourism as our visitors do."'
  },
  {
    id: 'dara',
    name: 'Dara Siem',
    role: 'Lead Eco-Guide & Marine Guardian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqfMv1aQdYbdTkDEzaCpRi_nhFziYFE4d7TVeOVH3-qYpLa-j1zk_1YasXzAz8tgNvtyPX0mx8En7hY4xlTvAfjxDX666VHKZKQBIwlk2aE4IwrD1_ePvbkT69MluuvHi2_e9ZS63rwk3V_Ee-bZtGdfEqo6XrQ3chlIwUr5w4yu93SEhu7XhsnyanPAkNSxiWuXHBzeOKnE_abtXOPZ1qJJJqGTo_9T6bBVy74GqIeqmj72Hb8cH0bGdm-tjUzMf7dLRxVGjn5oU',
    bio: 'Dara spearheads our southern coast boat adventures, Cardamom treks, and mangrove planting initiatives. He is a certified advanced diver and zero-plastic lead.',
    quote: '"The oceans and jungles of Cambodia are incredible sanctuaries. Protecting them is not a chore — it is a privilege we share with our guests."'
  },
  {
    id: 'sophea',
    name: 'Sophea Keo',
    role: 'Artisanal Weaving Liaison',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFmb2GiH7-PeKYdAD35TE3f4hpdLIL4uLSC0cSJ_S0AkJEnyUE_E748z6lAj25WrVONvoyXPniIj-5EGRjkbN5f8W3dWuALT1ghdulnlHxGYWU3qDIjjNScId-axytgp4mfeoLyO80gzaMMEPMx0_n5ybKCAaNue8KUKvTrxt25XIfrsWkJtt9HJhOF7_tV8VHnrSTai_NPZyEhjPo0PaT3K87qV9kamZ2B7D5HM2srtBHByirrvviEyv8wA54tGSwEytxj-M_73w',
    bio: 'A master weaver from Silk Island herself, Sophea preserves the intricate oral blueprints of Khmer silk patterns. She handles educational workshops for visiting guests.',
    quote: '"Each loom is a traditional musical instrument that spins thread into poetry. We keep this historic tradition breathing for generations."'
  }
];

export default function AboutView() {
  const [selectedMember, setSelectedMember] = useState<TeamMember>(TEAM[0]);
  
  // Contact Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setStatus('sending');
      setTimeout(() => {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setStatus('idle'), 4000);
      }, 1200);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* About Sub-Hero */}
      <section className="relative h-[280px] w-full flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/45 z-10"></div>
          <img 
            alt="Colonial stone gateway" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqJ1hN3s8GNgpZft391hDOLJSZMfxQHyLPhsOZ6qZDgDb2FsjYsTofLEiWBMvYPVLJuXc2uR7LhUSo3paiAIPUGpQ_xfbt5gfRa7duHg1ulSUCkndgwykgANTOiqA07fTLFT_WJaEjyXNuU3rTfm3XzagqQSkbJpTPJRqQCKysWpXO5ANTXsG2nfPrYyieKq02kCJ-B3RR9uMvS7gl5A4PbVhkcsHFK2Yc9Xv0IgudOnB89JWhLFPaTe_QLAnJHd8kr_SS_9V15Bs"
          />
        </div>
        
        <div className="relative z-20 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 font-display tracking-tight">
            Our Story & Trust
          </h1>
          <p className="text-sm md:text-base text-white/90 font-sans font-light">
            An indigenous team of historical guides, community coordinators, and environmental guardians coming together.
          </p>
        </div>
      </section>

      {/* Narrative block */}
      <section className="py-20 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <img 
            alt="Fine Cambodian Silk weaving closeup" 
            className="rounded-2xl w-full h-[400px] object-cover shadow-xl border border-gray-100" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdxkR_MDaL1E1ba0lLARevwdnQkzDU3UHJO7h9FQp_bpDxEiGz2FOCn0tuk64wvCn-OxJxWfo5uU8YL88RANVquA4eoVuQvX6BPkBR7NdFaRxZuUC1yrOCxcSNZEx_kqsXQQS6IAsbBBdcDWcfYdv7ULUHGUvZhKMoEeENKFZVL_7_-3MjtVXS9-rD_Q-0G422HnE6PsSHqjxOiwDe8AlfW5UaI-dw2Uu6FnWKQNbwRqCvzI3c496XPDk9uOcPKqjTn88aioiwivs"
          />
        </div>
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest font-sans">
            How KhmerJourney Began
          </span>
          <h2 className="text-3xl font-bold text-dark font-display leading-tight">Weaving Heritage with Modern Sustainable Expeditions</h2>
          <p className="text-gray-500 font-sans font-light leading-relaxed text-sm md:text-base">
            KhmerJourney was founded with a singular, resolute intention: to construct tourist expeditions that are genuinely equitable. Standard travel packages often bypass local communities entirely, leaving the host villagers and natural habitats fragile.
          </p>
          <p className="text-gray-500 font-sans font-light leading-relaxed text-sm md:text-base">
            We operate in perfect, direct coordination with 34 certified village cooperatives across Siem Reap, Phnom Penh, Kampot, and Koh Rong. When you trace sandscapes, cycle heritage roads, or eat street skewers with us, your investment bypasses corporate layers to fund local weavers, plant native saplings, and support village schools.
          </p>
          
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-150">
            <div>
              <span className="text-2xl font-extrabold text-primary-container block font-display">80%+</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-sans">Direct Local Retention</span>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-primary-container block font-display">100%</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-sans">Locally Led Guides</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Profile Block (Interactive) */}
      <section className="py-20 bg-gray-50 border-y border-gray-150">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark font-display">The KhmerJourney Guardians</h2>
            <p className="text-gray-550 mt-2 text-xs font-sans max-w-md mx-auto">
              Our indigenous team handles every detail with love, respect, and deep ancestral knowledge of Cambodia. Click on a team lead to read their focus story.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* List of members cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TEAM.map((member) => (
                <div 
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`p-6 rounded-2xl bg-white border cursor-pointer transition-all duration-350 flex items-start gap-4 hover:shadow-md ${selectedMember.id === member.id ? 'border-primary ring-2 ring-primary-container/25 shadow-md scale-[1.01]' : 'border-gray-150'}`}
                >
                  <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-gray-100 bg-gray-100">
                    <img alt={member.name} className="w-full h-full object-cover" src={member.image} />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm font-display">{member.name}</h4>
                    <span className="text-[10px] font-semibold text-primary-container uppercase tracking-wider font-sans block mt-0.5">{member.role}</span>
                    <p className="text-gray-500 text-[10.5px] font-sans font-light leading-snug mt-2 line-clamp-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Focus Details Card */}
            <div className="lg:col-span-5 bg-white border border-gray-100 p-8 rounded-3xl shadow-xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary bg-gray-100">
                  <img alt={selectedMember.name} className="w-full h-full object-cover" src={selectedMember.image} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark font-display">{selectedMember.name}</h3>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider block font-sans">{selectedMember.role}</span>
                </div>
              </div>

              <div className="bg-primary/5 p-4 rounded-xl border-l-4 border-primary-container italic text-dark text-xs leading-relaxed leading-normal font-sans font-light select-none">
                {selectedMember.quote}
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">Field Biography</h4>
                <p className="text-gray-550 text-xs leading-relaxed font-sans font-light">
                  {selectedMember.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-150 flex gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">verified</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-sans">Certified Cultural Guardian</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Inquiry Form */}
      <section className="py-20 max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-dark font-display">Plan Your Conscious Journey</h2>
          <p className="text-gray-550 mt-2 text-xs font-sans">
            Have a custom itinerary request? Want to coordinate details for group travelers? Write to us directly and our team leads will get back within 24 hours.
          </p>
        </div>

        {status === 'success' ? (
          <div className="bg-secondary/5 border border-secondary/20 p-8 rounded-2xl text-center space-y-4 animate-fade-in">
            <span className="material-symbols-outlined text-secondary text-5xl font-fill">verified</span>
            <h3 className="text-lg font-bold text-dark font-display">Inquiry Sent Successfully</h3>
            <p className="text-xs text-gray-550 leading-relaxed font-sans font-light max-w-sm mx-auto">
              We've received your query! Sothy or Malis will review the custom notes and send you a boutique travel blueprint very soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-6 bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Your Name</label>
                <input 
                  className="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none text-xs text-dark" 
                  placeholder="e.g. Sombo Chan" 
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Email Address</label>
                <input 
                  className="w-full h-11 px-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none text-xs text-dark" 
                  placeholder="e.g. sombo@example.com" 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Special Requests / Group Size / Itinerary Notes</label>
              <textarea 
                className="w-full min-h-[140px] p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-container focus:bg-white transition-all outline-none text-xs text-dark resize-y font-sans leading-relaxed" 
                placeholder="Share your dream destinations, preferred dates, total travelers count, and special community interests."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-secondary text-white font-bold py-3.5 rounded-lg hover:brightness-110 active:scale-95 transition-all text-sm tracking-wide disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending blueprint inquiry...' : 'Send Inquiry Plan'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
