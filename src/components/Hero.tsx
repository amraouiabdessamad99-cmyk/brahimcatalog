import React, { useState } from 'react';
import { MessageCircle, Phone, Sparkles, MapPin, Home, ArrowRight, Instagram } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import heroImage from '../assets/images/cabo_negro_hero_1779663067045.png';

interface HeroProps {
  currentLang: Language;
  onNavigateToSection: (sectionId: string) => void;
  onSearchFilter: (region: string, type: string) => void;
}

export default function Hero({ currentLang, onNavigateToSection, onSearchFilter }: HeroProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === 'AR';

  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchFilter(selectedRegion, selectedType);
    onNavigateToSection('properties');
  };

  const cities = [
    { key: 'cabo-negro', name: { FR: "Cabo Negro", AR: "كابو نيكرو", ES: "Cabo Negro", EN: "Cabo Negro" } },
    { key: 'martil', name: { FR: "Martil", AR: "مرتيل", ES: "Martil", EN: "Martil" } },
    { key: 'mdiq', name: { FR: "M'diq", AR: "المضيق", ES: "M'diq", EN: "M'diq" } },
    { key: 'tamuda-bay', name: { FR: "Tamuda Bay", AR: "تمودة باي", ES: "Tamuda Bay", EN: "Tamuda Bay" } },
    { key: 'fnideq', name: { FR: "Fnideq", AR: "الفنيدق", ES: "Fnideq", EN: "Fnideq" } },
  ];

  const types = [
    { key: 'Appartement', name: { FR: "Appartement", AR: "شقة", ES: "Apartamento", EN: "Apartment" } },
    { key: 'Studio', name: { FR: "Studio", AR: "ستوديو", ES: "Estudio", EN: "Studio" } },
    { key: 'Villa', name: { FR: "Villa", AR: "فيلا", ES: "Villa", EN: "Villa" } },
  ];

  return (
    <section id="accueil" className="relative min-h-[92vh] flex items-center justify-center bg-neutral-950 overflow-hidden py-12 md:py-20">
      
      {/* Background Hero Image with Deep Luxury Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Cabo Negro Premium Villa"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.45] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-transparent to-neutral-950/20"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Top Gold Badge */}
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full mb-8 animate-pulse text-amber-500 text-xs tracking-wider uppercase font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.heroBadge}</span>
        </div>

        {/* Display Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-center font-bold text-white tracking-wider max-w-4xl mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-250 to-amber-600">
            {t.heroTitle}
          </span>
        </h1>

        {/* Professional Subtitles describing Brahim as prime advisor */}
        <p className={`text-base sm:text-lg md:text-xl text-neutral-300 text-center max-w-3xl mb-10 leading-relaxed ${isRtl ? 'font-sans' : 'font-light'}`}>
          {t.heroSubtitle}
        </p>

        {/* Core Quick Contact channels - Phone & WhatsApp & Instagram directly with active CTA styling */}
        <div className={`flex flex-col lg:flex-row items-center gap-4 mb-12 w-full max-w-4xl justify-center ${isRtl ? 'flex-row-reverse' : ''}`}>
          
          <a
            href="https://wa.me/212694101419"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-auto inline-flex items-center justify-center px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-xl shadow-emerald-950/20 transition-all duration-300 transform hover:-translate-y-0.5 space-x-2 space-x-reverse text-sm cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-white animate-bounce" />
            <span>{t.heroContactWhatsApp}</span>
          </a>

          <a
            href="https://www.instagram.com/brahim.propiedades"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-auto inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:from-pink-700 hover:via-rose-600 hover:to-amber-600 text-white font-extrabold rounded-xl shadow-xl shadow-pink-950/20 transition-all duration-300 transform hover:-translate-y-0.5 space-x-2 space-x-reverse text-sm cursor-pointer"
          >
            <Instagram className="w-5 h-5 text-white" />
            <span>{currentLang === 'AR' ? 'إنستغرام مباشر' : 'Instagram Direct'}</span>
          </a>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 items-center justify-center">
            <a
              href="tel:+212694101419"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-4 bg-transparent hover:bg-white/5 border border-amber-500/50 text-amber-500 font-extrabold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 space-x-1.5 space-x-reverse text-xs cursor-pointer"
            >
              <Phone className="w-4.5 h-4.5 text-amber-500" />
              <span>{t.heroContactCall}: +212 694-101419</span>
            </a>
            <a
              href="tel:+212776305890"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-4 bg-transparent hover:bg-white/5 border border-amber-500/50 text-amber-500 font-extrabold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 space-x-1.5 space-x-reverse text-xs cursor-pointer"
            >
              <Phone className="w-4.5 h-4.5 text-amber-500" />
              <span>{t.heroContactCall}: +212 776-305890</span>
            </a>
          </div>

        </div>

        {/* Active search filter widget wrapper - client interaction hub */}
        <div className="w-full max-w-4xl bg-neutral-900/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-amber-500/20 shadow-2xl">
          <form onSubmit={handleSearchSubmit} className={`grid grid-cols-1 md:grid-cols-3 gap-6 items-end ${isRtl ? 'text-right' : 'text-left'}`}>
            
            {/* Region selector */}
            <div className="flex flex-col space-y-2">
              <label className="text-xs uppercase tracking-widest text-neutral-400 font-bold flex items-center space-x-1.5 space-x-reverse">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{t.searchRegion}</span>
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full py-3 px-4 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-200 text-sm focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="all">{t.anyRegion}</option>
                {cities.map((city) => (
                  <option key={city.key} value={city.key}>
                    {city.name[currentLang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Type selector */}
            <div className="flex flex-col space-y-2">
              <label className="text-xs uppercase tracking-widest text-neutral-400 font-bold flex items-center space-x-1.5 space-x-reverse">
                <Home className="w-3.5 h-3.5 text-amber-500" />
                <span>{t.searchType}</span>
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full py-3 px-4 rounded-xl bg-neutral-800 border border-neutral-700 text-neutral-200 text-sm focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="all">{t.anyType}</option>
                {types.map((type) => (
                  <option key={type.key} value={type.key}>
                    {type.name[currentLang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit search filters callback trigger */}
            <div className="w-full">
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-extrabold text-sm tracking-widest transition-all shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center space-x-2 space-x-reverse"
              >
                <span>{t.searchButton}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        </div>

        {/* Social channels visual feedback links */}
        <div className={`mt-10 flex items-center justify-center space-x-6 space-x-reverse ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
          <a
            href="https://www.instagram.com/brahim.propiedades"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-1.5 text-xs text-neutral-400 hover:text-amber-500 transition-colors"
          >
            {/* Custom vector circle logo representing Instagram */}
            <span className="p-1.5 rounded bg-neutral-900 border border-neutral-800 group-hover:border-amber-500/50 flex justify-center items-center">
              <svg className="w-4 h-4 fill-current text-neutral-400 group-hover:text-amber-500" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </span>
            <span className="font-mono tracking-wider">Instagram</span>
          </a>

          <a
            href="https://www.tiktok.com/@brahim.propiedades"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-1.5 text-xs text-neutral-400 hover:text-amber-500 transition-colors"
          >
            {/* Custom vector circle logo representing TikTok */}
            <span className="p-1.5 rounded bg-neutral-900 border border-neutral-800 group-hover:border-amber-500/50 flex justify-center items-center">
              <svg className="w-4 h-4 fill-current text-neutral-400 group-hover:text-amber-500" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.94-1.74-.22-.2-.42-.43-.61-.67-.02 2.44-.01 4.88-.01 7.32-.03 2.51-.83 5.12-2.6 6.88-1.77 1.78-4.46 2.51-6.94 2.18-2.52-.33-4.9-1.92-5.91-4.28-1.02-2.37-.8-5.27.61-7.44 1.34-2.07 3.7-3.32 6.18-3.23.01 3.93 0 3.93 0 3.93-1.12-.05-2.29.35-3.04 1.18-.75.83-.93 2.08-.55 3.12.38 1.04 1.4 1.76 2.51 1.83 1.11.08 2.22-.44 2.72-1.43.34-.67.38-1.45.37-2.2-.01-4.04-.01-8.08-.01-12.12-.01-.32-.08-.66.08-.96.15-.31.42-.51.72-.64.12-.05.25-.06.38-.07z" />
              </svg>
            </span>
            <span className="font-mono tracking-wider">TikTok</span>
          </a>
        </div>

      </div>
    </section>
  );
}
